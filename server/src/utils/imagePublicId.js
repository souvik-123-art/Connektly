export const imagePublicId = (imgurl) => {
  const splitedUrl = imgurl.split("/upload/");
  if (splitedUrl < 2) return;
  const urlwithExtension = splitedUrl[1].split("/").slice(1).join("/");

  const publicId = urlwithExtension.substring(
    0,
    urlwithExtension.lastIndexOf(".")
  );
  return publicId;
};
