import { ImageResponse } from "next/og";

export const size = {
  width: 48,
  height: 48,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#090a0c",
          borderRadius: 10.5,
          border: "1.5px solid #23262f",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: 30,
            height: 27,
            gap: 3,
          }}
        >
          <div
            style={{
              width: 30,
              height: 9,
              borderRadius: 2.7,
              backgroundColor: "#f4f4f5",
            }}
          />
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              marginLeft: 9,
              gap: 3,
            }}
          >
            <div
              style={{
                width: 9,
                height: 15,
                borderRadius: 2.7,
                backgroundColor: "#f4f4f5",
              }}
            />
            <div
              style={{
                width: 9,
                height: 15,
                borderRadius: 2.7,
                backgroundColor: "#6c8cff",
              }}
            />
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
