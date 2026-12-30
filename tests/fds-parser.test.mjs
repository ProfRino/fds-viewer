import assert from 'node:assert';
import fs from 'node:fs';

const src = fs.readFileSync(new URL('../js/fds-parser.js', import.meta.url), 'utf8');
const { FDSParser } = new Function(src + '\nreturn { FDSParser };')();

// Commented-out namelist lines such as /&OBST ... / are ignored by FDS
{
    const fds = [
        "&HEAD CHID='comment_test' /",
        "&TIME T_END=10 /",
        "&MESH IJK=10,10,10, XB=0,10,0,10,0,10 /",
        "&OBST XB=1,2,1,2,0,1 /",
        "/&OBST XB=3,4,3,4,0,1 /",
        "  &OBST XB=5,6,5,6,0,1 /",
        "comment &OBST XB=7,8,7,8,0,1 /",
        "&TAIL /",
    ].join('\n');

    const parsed = new FDSParser().parse(fds);
    assert.strictEqual(parsed.obsts.length, 2, 'only active &OBST lines should be parsed');
}

console.log('fds-parser: ok');
