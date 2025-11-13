// Tests for AbortSignal.any()

test(t => {
  const controller1 = new AbortController();
  const controller2 = new AbortController();

  const combined = AbortSignal.any([controller1.signal, controller2.signal]);

  assert_equals(typeof combined, "object");
  assert_false(combined.aborted, "combined should start un-aborted");

  controller1.abort("reason1");
  assert_true(combined.aborted, "combined should abort when any signal aborts");
  assert_equals(combined.reason, "reason1");
}, "AbortSignal.any() aborts when the first signal aborts");

test(t => {
  assert_throws_js(TypeError, () => AbortSignal.any([123]),
    "AbortSignal.any() should throw TypeError for invalid items");
}, "AbortSignal.any() throws on invalid input");
