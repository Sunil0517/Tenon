import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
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
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: 100,
            height: 90,
            gap: 10,
          }}
        >
          <div
            style={{
              width: 100,
              height: 30,
              borderRadius: 9,
              backgroundColor: "#f4f4f5",
            }}
          />
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              marginLeft: 30,
              gap: 10,
            }}
          >
            <div
              style={{
                width: 30,
                height: 50,
                borderRadius: 9,
                backgroundColor: "#f4f4f5",
              }}
            />
            <div
              style={{
                width: 30,
                height: 50,
                borderRadius: 9,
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
