// one-line entry
import{writeFileSync as wr}from'node:fs';
const outDir=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const line='The song on repeat in my headphones the longest is the one that found me at 2 a.m. and refused to let the night end.';
wr(outDir+'/entry.txt',line+'
');
