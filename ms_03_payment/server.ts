import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import paymentRoutes from "./routes/paymentRoutes";

dotenv.config({ quiet: true });

const app = express();

app.use(cors());
app.use(express.json());

// Halaman utama
app.get("/", (_req, res) => {
    res.json({
        message: "Payment Microservice berjalan",
        service: "ms_03_payment"
    });
});

// Endpoint Payment
app.use("/payments", paymentRoutes);

const PORT = Number(process.env.PORT || 3002);
const HOST = process.env.BIND_HOST;

if (HOST) {
    app.listen(PORT, HOST, () => {
        console.log(`Payment Server berjalan di http://${HOST}:${PORT}`);
    });
} else {
    app.listen(PORT, () => {
        console.log(`Payment Server berjalan di http://localhost:${PORT}`);
    });
}
