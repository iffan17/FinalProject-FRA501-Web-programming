import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(request) {
  try {
    const { receiptCode, phone } = await request.json();

    if (!receiptCode || !phone) {
      return NextResponse.json(
        { success: false, message: "Receipt code and phone number are required." },
        { status: 400 }
      );
    }

    const { data: receipt, error: receiptError } = await supabase
      .from("receipts")
      .select("*")
      .eq("code", receiptCode)
      .eq("cus_phone", phone)
      .single();

    if (receiptError || !receipt) {
      return NextResponse.json(
        { success: false, message: "Receipt not found or phone number does not match." },
        { status: 404 }
      );
    }

    if (receipt.is_claimed) {
      return NextResponse.json(
        { success: false, message: "This receipt has already been claimed." },
        { status: 400 }
      );
    }

    const { data: items, error: itemError } = await supabase
      .from("receipt_items")
      .select(`
        quantity,
        products (
          p_id,
          name,
          impact_co2
        )
      `)
      .eq("r_id", receipt.r_id);

    if (itemError || !items || items.length === 0) {
      return NextResponse.json(
        { success: false, message: "No product items found for this receipt." },
        { status: 404 }
      );
    }

    const totalCo2 = items.reduce((sum, item) => {
      return sum + Number(item.quantity) * Number(item.products.impact_co2);
    }, 0);

    const { data: claim, error: claimError } = await supabase
      .from("claims")
      .insert({
        r_id: receipt.r_id,
        total_co2: totalCo2,
        cus_phone: phone,
      })
      .select()
      .single();

    if (claimError) {
      return NextResponse.json(
        { success: false, message: claimError.message },
        { status: 500 }
      );
    }

    const { error: updateError } = await supabase
      .from("receipts")
      .update({ is_claimed: true })
      .eq("r_id", receipt.r_id);

    if (updateError) {
      return NextResponse.json(
        { success: false, message: updateError.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Claim successful.",
      claim,
      receipt,
      items,
      totalCo2,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}