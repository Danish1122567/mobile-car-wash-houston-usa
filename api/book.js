export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }
  const booking = req.body;
  console.log("Booking received:", booking);
  return res.status(201).json({
    message: "We will contact you soon via Messenger or phone.",
    booking,
  });
}
