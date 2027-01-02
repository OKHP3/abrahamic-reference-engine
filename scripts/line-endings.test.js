// Git for Windows checks text files out with CRLF unless the repository says
// otherwise. Those files no longer match the stored bytes, and without any rule a
// Git on another system lists them as modified. The first rule in .gitattributes
// checks them out with LF everywhere.
import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, utimesSync, writeFileSync } from 'node:fs'
import { devNull, tmpdir } from 'node:os'
import { join } from 'node:path'

const attributes = readFileSync(new URL('../.gitattributes', import.meta.url))
const fixtures = {
  'page.html': Buffer.from('<p>one</p>\n<p>two</p>\n'),
  'notes.md': Buffer.from('one\ntwo\n'),
  'legacy-crlf.txt': Buffer.from('one\r\ntwo\r\n'),
  'legacy-mixed.txt': Buffer.from('one\r\ntwo\n'),
  'image.png': Buffer.from('89504e470d0a1a0a0000646174610d0a', 'hex'),
}

function git(cwd, ...args) {
  // Ignore the computer's own Git settings so that the test sets autocrlf itself.
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.startsWith('GIT_')))
  Object.assign(env, { GIT_CONFIG_GLOBAL: devNull, GIT_CONFIG_NOSYSTEM: '1' })
  return execFileSync('git', ['-c', 'safe.directory=*', '-c', 'user.name=test', '-c', 'user.email=test@example.invalid', ...args], { cwd, env, encoding: 'utf8' })
}

// Check out with autocrlf=true, then list changes with autocrlf=false.
function windowsCloneReadElsewhere(t, rules) {
  const temp = mkdtempSync(join(tmpdir(), 'line-endings-'))
  t.after(() => rmSync(temp, { recursive: true, force: true }))
  const source = join(temp, 'source')
  const clone = join(temp, 'clone')
  mkdirSync(source)
  git(source, 'init', '-q')
  for (const [name, data] of Object.entries(fixtures)) writeFileSync(join(source, name), data)
  // Store the bytes as they are, then add the rules, as this repository did.
  git(source, '-c', 'core.autocrlf=false', 'add', '.')
  git(source, 'commit', '-qm', 'files')
  writeFileSync(join(source, '.gitattributes'), rules)
  git(source, '-c', 'core.autocrlf=false', 'add', '.gitattributes')
  git(source, 'commit', '-qm', 'rules')

  git(temp, 'clone', '-q', '-c', 'core.autocrlf=true', source, clone)
  git(clone, 'config', 'core.autocrlf', 'false')
  // A new mtime makes Git compare content instead of trusting its index.
  for (const name of Object.keys(fixtures)) utimesSync(join(clone, name), 1, 1)
  return { clone, changed: git(clone, 'diff', '--name-only').split('\n').filter(Boolean) }
}

test('a Windows checkout is clean and keeps every byte', (t) => {
  const { clone, changed } = windowsCloneReadElsewhere(t, attributes)
  assert.deepEqual(changed, [])
  for (const [name, data] of Object.entries(fixtures)) assert.deepEqual(readFileSync(join(clone, name)), data, name)
})

test('the fixture shows the noise without the rule', (t) => {
  assert.deepEqual(windowsCloneReadElsewhere(t, '').changed, ['notes.md', 'page.html'])
})

test('the default rule comes first, because later rules win', () => {
  const rules = attributes.toString('utf8').split(/\r?\n/).filter((line) => line.trim() && !line.startsWith('#'))
  assert.equal(rules[0], '* text=auto eol=lf')
})
