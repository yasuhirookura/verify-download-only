import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export default async function handler(req, res) {
  try {
    const { session_id } = req.query;

    if (!session_id) {
      return res.status(400).json({
        ok: false,
        message: "session_id がありません"
      });
    }

    const session = await stripe.checkout.sessions.retrieve(session_id);

    if (session.payment_status !== "paid") {
      return res.status(403).json({
        ok: false,
        message: "未決済です"
      });
    }

    return res.status(200).json({
      ok: true,
      downloadUrl: "https://tools.okulab.com/seitai-lp-generator/lp-template.html"
    });

  } catch (e) {
    console.error(e);
    return res.status(500).json({
      ok: false,
      message: "サーバーエラーです"
    });
  }
}
