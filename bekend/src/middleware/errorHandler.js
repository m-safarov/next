const CODES = {
  400: "BAD_REQUEST",
  404: "NOT_FOUND",
  415: "UNSUPPORTED_MEDIA_TYPE",
}

export function errorHandler(err, req, res, next) {
  const status = err.status ?? 500
  if (status >= 500) req.log.error({ err }, "Server error")
    res.status(status).json({
  error: {
    code: CODES[status] ?? "INTERNAL_ERROR",
    message: status < 500 ? err.message : "Internal server error",
  },
})
}
