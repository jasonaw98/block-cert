import { NextResponse } from "next/server";
import { getAdminContract } from "@/lib/adminContract";
import { pinata } from "@/utils/config";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { ownerAddress, name, description, imageCID, attributes } = body;
    const metadata = {
      owner: ownerAddress,
      name,
      description,
      image: imageCID,
      attributes,
    };
    console.log(metadata, "This is the metadata");

    // 1️⃣ Upload metadata
    // Directly call the function instead of making an HTTP request
    // (Server-side fetch with relative URLs doesn't work)
    // const url = await pinata.upload.public.createSignedURL({
    //   expires: 60,
    // });
    // console.log({ url }, "This is the url data");
    // const upload = await pinata.upload.public
    //   .json({
    //     content: metadata,
    //     name: metadata.name,
    //     lang: "json",
    //   })
    //   .url(url);

    // console.log(upload, "This is the upload");
    // if (!upload.cid) {
    //   console.error("Upload failed");
    //   return NextResponse.json({ error: "Upload failed" }, { status: 500 });
    // }

    // 2️⃣ Mint certificate
    const contract = await getAdminContract();
    const tx = await contract.issueCertificate("0xE922133262F68D63452FFD6B583d9af99710a7D7", "bafkreihdnvr7d7uz5oygzd3sm3q3qu7io7c5k3rlofcltpittoknvtf6yu");
    // const tx = await contract.issueCertificate(ownerAddress, upload.cid);
    const receipt = await tx.wait();

    // // 3️⃣ Extract tokenId
    const event = receipt.logs
      .map((log: any) => {
        try {
          return contract.interface.parseLog(log);
        } catch {
          return null;
        }
      })
      .find((e: any) => e?.name === "CertificateIssued");

    const tokenId = event?.args?.tokenId?.toString();
    console.log(tokenId, "This is the tokenId");

    return NextResponse.json({
      success: true,
      tokenId,
    //   tokenURI: upload.cid,
      owner: ownerAddress,
      name: name,
      description: description,
      image: imageCID,
      attributes: attributes,
    });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: "Minting failed" }, { status: 500 });
  }
}