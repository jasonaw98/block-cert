import { ethers } from "ethers";
import { AntiqueCertificateABI } from "./abi";

export function getContract() {
  const provider = new ethers.JsonRpcProvider(
    process.env.NEXT_PUBLIC_RPC_URL
  );

  return new ethers.Contract(
    process.env.NEXT_PUBLIC_CONTRACT_ADDRESS!,
    AntiqueCertificateABI,
    provider
  );
}
