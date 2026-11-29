'use strict';

const lib = require('../lib');
const onml = require('onml');
const jsof = require('jsof');
const alpha = require('./alpha.json');
// expect = require('chai').expect;

const dat = {
  word: {
    src: [{
      name: 'data',
      bits: 32
    }],
    dst: []
  },
  bytes: {
    src: alpha,
    dst: [],
    opt: {
      hspace: 800
    }
  },
  dark: {
    src: alpha,
    dst: [],
    opt: {
      hspace: 800,
      skin: 'dark'
    }
  }
};
describe('basic', function() {
  Object.keys(dat).forEach(function(key) {
    it(key, function(done) {
      var src = dat[key].src;
      var dst = dat[key].dst;
      var opt = dat[key].opt;
      var res = lib.render(src, opt);
      try {
        // expect(res).to.deep.eq(dst);
        console.log(onml.stringify(res, 2));
      } catch (err) {
        console.log(jsof.s(res));
        throw err;
      }
      dst.unshift('text', {
        x: 20,
        y: 20,
        'font-size': 16
      });
      // var svg = ['svg', { viewBox: '0 0 400 100', width: 400, height: 100, xmlns: 'http://www.w3.org/2000/svg' }, dst];
      done();
    });
  });
});/* eslint no-console: 0 */
