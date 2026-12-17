import test from 'node:test';
import assert from 'node:assert/strict';
import {estimate,rates,quotePrice,priceBreakdown,sliderToArea,areaToSlider} from '../src/assets/interior.mjs';

test('all packages use falling marginal rates without price jumps or falling totals',()=>{
  for(const r of rates){
    assert.ok(r[0]>r[1] && r[1]>r[2]);
    assert.equal(estimate(35,r),35*r[0]);
    assert.equal(estimate(60,r),35*r[0]+25*r[1]);
    for(const boundary of [35,60]) assert.ok(Math.abs(estimate(boundary+.000001,r)-estimate(boundary-.000001,r))<.1);
    for(let area=10;area<200;area++){
      assert.ok(estimate(area+1,r)>estimate(area,r));
      assert.ok(estimate(area+1,r)/(area+1)<=estimate(area,r)/area+.000001);
    }
    assert.ok(estimate(60,r)/60<estimate(35,r)/35);
    assert.ok(estimate(100,r)/100<estimate(60,r)/60);
  }
  assert.equal(quotePrice(54,0,false),670460);
  assert.equal(quotePrice(54,1,false),975460);
  assert.equal(quotePrice(54,2,false),1402460);
});

test('slider landmarks and package ordering hold across the full supported area range',()=>{
  for(const [position,area] of [[0,10],[100,35],[200,60],[300,200]]){
    assert.equal(sliderToArea(position),area);
    assert.equal(areaToSlider(area),position);
  }
  for(let area=10;area<=200;area++){
    assert.equal(sliderToArea(areaToSlider(area)),area);
    for(const with3d of [false,true]){
      assert.ok(quotePrice(area,2,with3d)>quotePrice(area,1,with3d));
      assert.ok(quotePrice(area,1,with3d)>quotePrice(area,0,with3d));
    }
  }
});

test('3D remains independently optional and does not change the base rate',()=>{
  for(const area of [10,35,54,60,61,120,200]){
    for(const index of [0,1,2]){
      const without=priceBreakdown(area,index,false),with3d=priceBreakdown(area,index,true);
      assert.equal(without.visualisation,0);
      assert.equal(with3d.base,without.base);
      assert.equal(with3d.total-without.total,area*5500);
    }
  }
  assert.equal(quotePrice(54,1,true),1272460);
});
