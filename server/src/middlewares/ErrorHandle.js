export const HandleError = (err, req, res, next) => {
  console.log("internal server error : ", err.message);

  return res.status(500).json({
    error: true,
    message: err.message,
  });
};
