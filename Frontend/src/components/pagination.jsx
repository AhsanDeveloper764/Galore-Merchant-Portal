// import React, { useState } from "react";
// import { Upload } from "antd";
// import {
//   InboxOutlined,
//   EyeOutlined,
//   DeleteOutlined,
// } from "@ant-design/icons";

// const { Dragger } = Upload;

// const PaginationABC = () => {
//   const [fileList, setFileList] = useState([]);
//   const [uploadProgress, setUploadProgress] = useState({});
//   const [localImage, setLocalImage] = useState(null);
//   const [uploadingUid, setUploadingUid] = useState(null);

//   const handlePreview = async (file) => {
//     let src = file.url || file.thumbUrl || localImage;
//     const imgWindow = window.open(src);
//     imgWindow?.document.write(`<img src="${src}" style="max-width: 100%" />`);
//   };

//   const handleRemove = () => {
//     setFileList([]);
//     setLocalImage(null);
//     setUploadProgress({});
//     setUploadingUid(null);
//   };

//   const customRequest = async ({ file, onSuccess, onProgress }) => {
//     const uid = file.uid;
//     setUploadingUid(uid);
//     setUploadProgress((prev) => ({ ...prev, [uid]: 0 }));

//     // Instant preview
//     const reader = new FileReader();
//     reader.readAsDataURL(file);
//     reader.onload = () => {
//       setLocalImage(reader.result);
//     };

//     // Simulate upload
//     let progress = 0;
//     const interval = setInterval(() => {
//       progress += 10;
//       setUploadProgress((prev) => ({ ...prev, [uid]: progress }));
//       onProgress({ percent: progress }, file);

//       if (progress >= 100) {
//         clearInterval(interval);
//         setTimeout(() => {
//           // Push file into fileList
//           setFileList([file]);
//           onSuccess("ok");
//         }, 300);
//       }
//     }, 150);
//   };

//   return (
//     <div style={{ maxWidth: 300, margin: "0 auto" }}>
//       {fileList.length === 0 ? (
//         <Dragger
//           name="file"
//           customRequest={customRequest}
//           listType="picture-card"
//           showUploadList={false}
//           accept="image/*"
//           style={{ padding: 20 }}
//         >
//           <p className="ant-upload-drag-icon">
//             <InboxOutlined style={{ fontSize: 30, color: "#FF6622" }} />
//           </p>
//           <p style={{ fontWeight: "500" }}>
//             Drop your images here, or{" "}
//             <span style={{ color: "#FF6622" }}>Browse</span>
//           </p>
//         </Dragger>
//       ) : (
//         <div
//           className="uploaded-box"
//           style={{
//             position: "relative",
//             height: 200,
//             border: "1px dashed #d9d9d9",
//             borderRadius: 8,
//             overflow: "hidden",
//           }}
//         >
//           {/* Uploaded Image */}
//           {localImage && (
//             <img
//               src={localImage}
//               alt="Uploaded"
//               style={{
//                 width: "100%",
//                 height: "100%",
//                 objectFit: "contain",
//               }}
//             />
//           )}

//           {/* Hover Actions */}
//           <div
//             style={{
//               position: "absolute",
//               top: 0,
//               left: 0,
//               height: "100%",
//               width: "100%",
//               backgroundColor: "rgba(0, 0, 0, 0.4)",
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               opacity: 1,
//             }}
//           >
//             <div style={{ display: "flex", gap: "20px" }}>
//               <EyeOutlined
//                 onClick={() => handlePreview(fileList[0])}
//                 style={{
//                   color: "#fff",
//                   fontSize: "20px",
//                   cursor: "pointer",
//                 }}
//               />
//               <DeleteOutlined
//                 onClick={handleRemove}
//                 style={{
//                   color: "#fff",
//                   fontSize: "20px",
//                   cursor: "pointer",
//                 }}
//               />
//             </div>
//           </div>

//           {/* Green Progress Bar */}
//           {uploadProgress[uploadingUid] < 100 && (
//             <div
//               style={{
//                 position: "absolute",
//                 bottom: 0,
//                 left: 0,
//                 height: "4px",
//                 width: `${uploadProgress[uploadingUid] || 0}%`,
//                 backgroundColor: "#52c41a",
//                 transition: "width 0.3s ease",
//               }}
//             />
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// export default PaginationABC;



import React, { useState } from "react";
import { Upload } from "antd";
import {
  InboxOutlined,
  EyeOutlined,
  DeleteOutlined,
} from "@ant-design/icons";

const { Dragger } = Upload;

const PaginationABC = () => {
  const [fileList, setFileList] = useState([]);
  const [uploadProgress, setUploadProgress] = useState({});
  const [localImage, setLocalImage] = useState(null);
  const [uploadingUid, setUploadingUid] = useState(null);

  const handlePreview = async (file) => {
    let src = file.url || file.thumbUrl || localImage;
    const imgWindow = window.open(src);
    imgWindow?.document.write(`<img src="${src}" style="max-width: 100%" />`);
  };

  const handleRemove = () => {
    setFileList([]);
    setLocalImage(null);
    setUploadProgress({});
    setUploadingUid(null);
  };

  const customRequest = async ({ file, onSuccess, onProgress }) => {
    const uid = file.uid;
    setUploadingUid(uid);
    setUploadProgress((prev) => ({ ...prev, [uid]: 0 }));

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setLocalImage(reader.result);
    };

    // Simulate upload progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setUploadProgress((prev) => ({ ...prev, [uid]: progress }));
      onProgress({ percent: progress }, file);

      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setFileList([file]);
          onSuccess("ok");
        }, 300);
      }
    }, 150);
  };

  return (
    <div style={{ maxWidth: "100%" }}>
      {fileList.length === 0 ? (
        <Dragger
          name="file"
          customRequest={customRequest}
          listType="picture-card"
          showUploadList={false}
          accept="image/*"
          style={{ padding: 35 }}
        >
          <p className="ant-upload-drag-icon">
            <InboxOutlined style={{ fontSize: 30, color: "#FF6622" }} />
          </p>
          <p style={{ fontWeight: "500" }}>
            Drop your images here, or{" "}
            <span style={{ color: "#FF6622" }}>Browse</span>
          </p>
        </Dragger>
      ) : (
        <div
          className="uploaded-box"
          style={{
            position: "relative",
            height: 200,
            border: "1px dashed #d9d9d9",
            borderRadius: 8,
            overflow: "hidden",
          }}
        >
          {/* Uploaded Image */}
          {localImage && (
            <img
              src={localImage}
              alt="Uploaded"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
              }}
            />
          )}

          {/* Hover Actions only on hover */}
          <div
            className="hover-actions"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              height: "100%",
              width: "100%",
              backgroundColor: "rgba(0, 0, 0, 0.4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: 0,
              transition: "opacity 0.3s",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.opacity = 1;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.opacity = 0;
            }}
          >
            <div style={{ display: "flex", gap: "20px" }}>
              <EyeOutlined
                onClick={() => handlePreview(fileList[0])}
                style={{
                  color: "#fff",
                  fontSize: "20px",
                }}
              />
              <DeleteOutlined
                onClick={handleRemove}
                style={{
                  color: "#fff",
                  fontSize: "20px",
                }}
              />
            </div>
          </div>

          {/* Green Progress Bar - only during upload */}
          {uploadProgress[uploadingUid] < 100 && (
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                height: "4px",
                width: `${uploadProgress[uploadingUid] || 0}%`,
                backgroundColor: "#52c41a",
                transition: "width 0.3s ease",
              }}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default PaginationABC;
