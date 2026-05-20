"use server";
import { ethers } from "ethers";
import { AntiqueCertificateABI } from "./abi";

export async function getAdminContract() {
  const provider = new ethers.JsonRpcProvider(process.env.NEXT_PUBLIC_RPC_URL);
  const wallet = new ethers.Wallet(
    process.env.ADMIN_PRIVATE_KEY!,
    provider
  );

  return new ethers.Contract(
    process.env.NEXT_PUBLIC_CONTRACT_ADDRESS!,
    AntiqueCertificateABI,
    wallet
  );
}
