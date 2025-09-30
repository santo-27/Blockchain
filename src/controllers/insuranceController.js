import contract from "../config/blockchain.js";

export const buyPolicy = async (req, res, next) => {
  try {
    const { flightId, premium } = req.body;
    if (!flightId || !premium) {
      return res.status(400).json({ error: "flightId and premium are required" });
    }

    const tx = await contract.buyPolicy(flightId, { value: premium });
    const receipt = await tx.wait();

    res.json({ success: true, txHash: receipt.transactionHash });
  } catch (err) {
    next(err);
  }
};

export const withdrawPayout = async (req, res, next) => {
  try {
    const tx = await contract.withdrawPayout();
    const receipt = await tx.wait();

    res.json({ success: true, txHash: receipt.transactionHash });
  } catch (err) {
    next(err);
  }
};

export const updateFlightStatus = async (req, res, next) => {
  try {
    const { flightId, delayed } = req.body;
    if (!flightId || delayed === undefined) {
      return res.status(400).json({ error: "flightId and delayed are required" });
    }

    const tx = await contract.updateFlightStatus(flightId, delayed);
    const receipt = await tx.wait();

    res.json({ success: true, txHash: receipt.transactionHash });
  } catch (err) {
    next(err);
  }
};
