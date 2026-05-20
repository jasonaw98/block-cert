import { NextResponse } from "next/server";
import { getContract } from "@/lib/contract";

export async function GET(
  req: Request,
  { params }: { params: { tokenId: string } }
) {
  try {
    const tokenId = BigInt(params.tokenId);
    const contract = getContract();

    const result = await contract.verifyCertificate(tokenId);

    return NextResponse.json({
      valid: result[0],
      owner: result[1],
      tokenURI: result[2],
      issuedAt: Number(result[3]),
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Certificate not found or invalid" },
      { status: 404 }
    );
  }
}
