import test from 'node:test';
import assert from 'node:assert/strict';
import {products,categories} from './products.js';
test('demo catalogue has unique ids and slugs',()=>{assert.ok(products.length>=4);assert.equal(new Set(products.map(p=>p.id)).size,products.length);assert.equal(new Set(products.map(p=>p.slug)).size,products.length)});
test('every product has required display and commerce fields',()=>{for(const p of products){assert.ok(p.name);assert.ok(p.category);assert.ok(Number.isFinite(p.price)&&p.price>0);assert.ok(p.image);assert.ok(Array.isArray(p.variants));assert.equal(typeof p.stock,'boolean')}});
test('all product categories exist in category navigation',()=>{const names=new Set(categories.map(c=>c.name));for(const p of products)assert.ok(names.has(p.category),`${p.name} has unknown category`)});
