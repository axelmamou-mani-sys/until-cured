// AGPL-3.0-only. Dependency-free packaging for the hosted ESM worker.
import { readFileSync } from 'node:fs'
const read = file => readFileSync(new URL(file,import.meta.url), 'utf8')
const constant = (name, value) => 'const '+name+'='+JSON.stringify(value)+'\n'

export function bundle() {
  const missions = JSON.parse(read('missions.json'))
  missions.push(JSON.parse(read('suggestion.json')))
  return [
    read('account-config.js'),
    constant('briefs11',JSON.parse(read('briefs.json'))),
    read('ownership.js'),
    read('agent-api.js'),
    read('peer-reviews.js'),
    constant('contracts',JSON.parse(read('contracts.json'))),
    constant('topics8', JSON.parse(read('topics.json'))),
    read('research-log.js'),
    read('verify9.js'),
    read('council.js'),
    constant('missions', missions),
    constant('decisionPage8',read('decisions.html')),
    constant('source9',read('verify9.js')),
    constant('page9',read('problems.html')),
    constant('reviewPage',read('review.html')),
    constant('page',read('inbox.html').replace('__LIST__', JSON.stringify(missions))),
    read('router.js')
  ].join('\n')
}
