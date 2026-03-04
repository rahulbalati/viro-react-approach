import React, { useState } from "react";
import {
  ViroARScene,
  ViroARSceneNavigator,
  ViroARPlaneSelector,
  Viro3DObject,
  ViroAmbientLight,
  ViroDirectionalLight
} from "@reactvision/react-viro";

type Vec3 = [number, number, number];

const MODEL = require("./assets/models/MFP_01.glb");

const ARScene = () => {

  const [scale, setScale] = useState<Vec3>([0.2, 0.2, 0.2]);
  const [rotation, setRotation] = useState<Vec3>([0, 0, 0]);
  const [position, setPosition] = useState<Vec3>([0, 0, 0]);

  const onPinch = (state: number, scaleFactor: number) => {
    if (state === 3) {
      setScale([
        scale[0] * scaleFactor,
        scale[1] * scaleFactor,
        scale[2] * scaleFactor
      ]);
    }
  };

  const onRotate = (state: number, rotationFactor: number) => {
    if (state === 3) {
      setRotation([
        rotation[0],
        rotation[1] + rotationFactor,
        rotation[2]
      ]);
    }
  };

  const onDrag = (
    dragToPos: Vec3,
    _source: any
  ) => {
    setPosition(dragToPos);
  };

  return (
    <ViroARScene>

      {/* Ambient light */}
      <ViroAmbientLight color="#ffffff" />

      {/* Directional light for shadows */}
      <ViroDirectionalLight
        color="#ffffff"
        direction={[0, -1, -0.2]}
        castsShadow={true}
      />

      {/* Plane detection + tap to place */}
      <ViroARPlaneSelector>

        <Viro3DObject
          source={MODEL}
          type="GLB"

          position={position}
          scale={scale}
          rotation={rotation}

          dragType="FixedToWorld"

          onPinch={onPinch}
          onRotate={onRotate}
          onDrag={onDrag}

        />

      </ViroARPlaneSelector>

    </ViroARScene>
  );
};

export default function App() {
  return (
    <ViroARSceneNavigator
      autofocus={true}
      initialScene={{ scene: ARScene }}
    />
  );
}