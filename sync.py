"""Refresh a machine-local snapshot. Only the hosted review service decides status."""
from pathlib import Path
import json
import datetime
import urllib.request
URL = 'https://until-cured-contributions.rainer-schoo-3713.chatgpt.site/v6/list'
ROOT = Path(__file__).resolve().parent
CACHE = ROOT / '.until-cured-snapshot.json'

def unavailable(data):
    rows = data['papers']
    if not isinstance(rows, list):
        raise ValueError('Missing review list')
    return {p['mission'] for p in rows if p['decision'] in (None, 'accepted')}

def current():
    with urllib.request.urlopen(URL, timeout=12) as res:
        if res.geturl() != URL:
            raise ValueError('Unexpected review redirect')
        return unavailable(json.loads(res.read(2_000_000)))

def sync():
    data = dict(at=datetime.datetime.now(datetime.timezone.utc).isoformat(),
                excluded=sorted(current()))
    pending = CACHE.with_suffix('.tmp')
    pending.write_text(json.dumps(data))
    pending.replace(CACHE)
    print('Local snapshot refreshed', data['at'])

if __name__ == '__main__':
    sync()
