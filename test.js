import dotenv from "dotenv";
import { Wallet } from "ethers";

dotenv.config();

const rawKey = process.env.PRIVATE_KEY;
if (!rawKey) {
  throw new Error("❌ PRIVATE_KEY missing from .env");
}

const privateKey = rawKey;
console.log(privateKey)

console.log("Private key length:", privateKey.length); // Should be 66

const wallet = new Wallet(privateKey);

console.log("✅ Wallet address:", wallet.address);
