import assert from "node:assert/strict";
import test from "node:test";
import { escapeHtml, isSafeHttpUrl } from "../src/site.ts";

test("isSafeHttpUrl accepts http(s) URLs and rejects unsafe protocols", () => {
  assert.equal(isSafeHttpUrl("https://api.xn--3ckue.jp/api/v1/liveries"), true);
  assert.equal(isSafeHttpUrl("  http://example.com/a.zip  "), true);
  assert.equal(isSafeHttpUrl("javascript:alert(1)"), false);
  assert.equal(isSafeHttpUrl("data:text/html,<script>alert(1)</script>"), false);
  assert.equal(isSafeHttpUrl("//evil.example/x"), false);
  assert.equal(isSafeHttpUrl(""), false);
  assert.equal(isSafeHttpUrl(undefined), false);
});

test("escapeHtml encodes HTML metacharacters and handles empty values", () => {
  assert.equal(escapeHtml(`<a href="x">'&'</a>`), "&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;");
  assert.equal(escapeHtml(null), "");
  assert.equal(escapeHtml(undefined), "");
});
