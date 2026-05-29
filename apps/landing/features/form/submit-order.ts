"use server";

export type OrderPayload = {
    name: string;
    contact: string;
    project?: string;
};

export type SubmitOrderResult =
    | { success: true }
    | { success: false; error: string };

export async function submitOrder(data: OrderPayload): Promise<SubmitOrderResult> {
    // TODO: replace with real backend call
    await new Promise((resolve) => setTimeout(resolve, 1200));
    console.log("[order] new request:", data);
    return { success: true };
}
