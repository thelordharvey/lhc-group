import { test } from "node:test";
import assert from "node:assert/strict";
import { SOLANA_WALLET } from "./solana-payment.ts";

test("SOL deposit address matches the one supplied by the user", () => {
  assert.equal(SOLANA_WALLET, "FKJebpWNaP63Z1Bsc3cM6KZNK72EqSqjfKoGUDpd2MSb");
});

test("SOL deposit address is a valid Solana base58 public key", () => {
  // base58 excludes 0, O, I and l; a wallet address is 32-44 characters.
  assert.match(SOLANA_WALLET, /^[1-9A-HJ-NP-Za-km-z]{32,44}$/);
});
