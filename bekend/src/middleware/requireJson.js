export function requireJson(req, res, next) {
if (req.is("application/json")) return next()
  res.status(415).json({
  error: {
    code: "UNSUPPORTED_MEDIA_TYPE",
    message: "Send Content-Type: application/json",
  },
})
}
