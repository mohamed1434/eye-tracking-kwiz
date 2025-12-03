"use client";

import { useEffect, useRef, useState } from "react";

interface EyePosition {
  irisX: number;
  irisY: number;
  pupilX: number;
  pupilY: number;
  highlightX: number;
  highlightY: number;
}

interface LetsTalkButtonProps {
  size?: number; // Size in pixels (default: 256)
}

// Circular Marquee Component using SVG textPath
function CircularMarquee({ size = 256 }: { size: number }) {
  const [offset, setOffset] = useState(0);
  const animationRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const animate = () => {
      setOffset((prev) => {
        const newOffset = prev + 0.05; // Smooth speed adjustment
        return newOffset >= 100 ? newOffset - 100 : newOffset;
      });
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  // Generate enough text to cover the full circle plus overlap
  const textContent = Array(4)
    .fill("LET'S TALK •")
    .join(" ");

  // Scale font size based on button size
  const fontSize = (size / 256) * 18;
  const radius = (size / 256) * 100;

  return (
    <svg
      className="absolute inset-0 w-full h-full"
      viewBox={`0 0 ${size} ${size}`}
      style={{ overflow: "visible" }}
    >
      <defs>
        <path
          id={`circularTextPath-${size}`}
          d={`M ${size/2},${size/2} m -${radius},0 a ${radius},${radius} 0 1,1 ${radius*2},0 a ${radius},${radius} 0 1,1 -${radius*2},0`}
          fill="none"
        />
      </defs>
      <text
        fontSize={fontSize}
        fill="black"
        fontWeight="600"
        letterSpacing="4px"
        fontFamily="Arial, sans-serif"
        style={{ pointerEvents: "none" }}
      >
        <textPath href={`#circularTextPath-${size}`} startOffset={`${offset}%`}>
          {textContent}
        </textPath>
      </text>
    </svg>
  );
}

export default function LetsTalkButton({ size = 256 }: LetsTalkButtonProps) {
  const buttonRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const animationFrameRef = useRef<number | null>(null);
  
  const [leftEye, setLeftEye] = useState<EyePosition>({
    irisX: 6.594,
    irisY: 18,
    pupilX: 6.594,
    pupilY: 18,
    highlightX: 7.911,
    highlightY: 15.443,
  });
  const [rightEye, setRightEye] = useState<EyePosition>({
    irisX: 25,
    irisY: 18,
    pupilX: 25,
    pupilY: 18,
    highlightX: 26.317,
    highlightY: 15.443,
  });
  const [containerRotation, setContainerRotation] = useState({
    xAngle: 0,
    yAngle: 0,
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!buttonRef.current || !svgRef.current) return;

      // Cancel previous animation frame if exists
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }

      // Use requestAnimationFrame for smooth updates
      animationFrameRef.current = requestAnimationFrame(() => {
        const svgRect = svgRef.current!.getBoundingClientRect();
        const buttonRect = buttonRef.current!.getBoundingClientRect();
        const buttonCenterX = buttonRect.left + buttonRect.width / 2;
        const buttonCenterY = buttonRect.top + buttonRect.height / 2;

        // 3D rotation for the container
        const mouseXRelativeToContainer = e.clientX - buttonCenterX;
        const mouseYRelativeToContainer = e.clientY - buttonCenterY;
        
        const containerXAngle = 60 * (mouseXRelativeToContainer / window.innerWidth);
        const containerYAngle = -60 * (mouseYRelativeToContainer / window.innerHeight);
        
        setContainerRotation({
          xAngle: containerXAngle,
          yAngle: containerYAngle,
        });

        // Convert SVG viewBox coordinates (0-36) to screen coordinates
        const svgScale = svgRect.width / 36;

        // Eye centers in SVG coordinates
        const leftEyeCenterX = 8.828;
        const leftEyeCenterY = 18;
        const rightEyeCenterX = 27.234;
        const rightEyeCenterY = 18;

        // Convert mouse position to SVG coordinates
        const mouseX = (e.clientX - svgRect.left) / svgScale;
        const mouseY = (e.clientY - svgRect.top) / svgScale;

        // Calculate movement for left eye
        const leftDeltaX = mouseX - leftEyeCenterX;
        const leftDeltaY = mouseY - leftEyeCenterY;
        const leftDistance = Math.sqrt(leftDeltaX ** 2 + leftDeltaY ** 2);
        const leftMaxDistance = 3.5; // Max movement in SVG units
        const leftMovementDistance = Math.min(leftDistance * 0.35, leftMaxDistance);
        
        const leftAngle = Math.atan2(leftDeltaY, leftDeltaX);
        const leftIrisX = leftEyeCenterX + Math.cos(leftAngle) * leftMovementDistance;
        const leftIrisY = leftEyeCenterY + Math.sin(leftAngle) * leftMovementDistance;

        // Calculate movement for right eye
        const rightDeltaX = mouseX - rightEyeCenterX;
        const rightDeltaY = mouseY - rightEyeCenterY;
        const rightDistance = Math.sqrt(rightDeltaX ** 2 + rightDeltaY ** 2);
        const rightMaxDistance = 3.5;
        const rightMovementDistance = Math.min(rightDistance * 0.35, rightMaxDistance);
        
        const rightAngle = Math.atan2(rightDeltaY, rightDeltaX);
        const rightIrisX = rightEyeCenterX + Math.cos(rightAngle) * rightMovementDistance;
        const rightIrisY = rightEyeCenterY + Math.sin(rightAngle) * rightMovementDistance;

        setLeftEye({
          irisX: leftIrisX,
          irisY: leftIrisY,
          pupilX: leftIrisX,
          pupilY: leftIrisY,
          highlightX: leftIrisX + 1.317,
          highlightY: leftIrisY - 2.557,
        });

        setRightEye({
          irisX: rightIrisX,
          irisY: rightIrisY,
          pupilX: rightIrisX,
          pupilY: rightIrisY,
          highlightX: rightIrisX + 1.317,
          highlightY: rightIrisY - 2.557,
        });
      });
    };

    document.addEventListener("mousemove", handleMouseMove);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  // Scale SVG size based on button size
  const svgSize = (size / 256) * 120;

  return (
    <div
      ref={buttonRef}
      className="relative rounded-full bg-[#87CEEB] cursor-pointer shadow-lg hover:shadow-xl transition-shadow overflow-hidden"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        transformStyle: "preserve-3d",
        willChange: "transform",
        transform: `perspective(500px) rotateX(${containerRotation.yAngle.toFixed(2)}deg) rotateY(${containerRotation.xAngle.toFixed(2)}deg)`,
        transition: "transform 0.1s ease-out",
      }}
    >
        {/* Circular Marquee Text - SVG textPath with smooth animation */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-full">
          <CircularMarquee size={size} />
        </div>

        {/* SVG Eyes with mouse tracking - smaller size */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg
            ref={svgRef}
            width={`${svgSize}px`}
            height={`${svgSize}px`}
            viewBox="0 0 36 36"
            xmlns="http://www.w3.org/2000/svg"
            className="pointer-events-none"
            preserveAspectRatio="xMidYMid meet"
          >
            {/* Left Eye - Outer shape (fixed) */}
            <ellipse fill="#F5F8FA" cx="8.828" cy="18" rx="7.953" ry="13.281"></ellipse>
            <path
              fill="#E1E8ED"
              d="M8.828 32.031C3.948 32.031.125 25.868.125 18S3.948 3.969 8.828 3.969S17.531 10.132 17.531 18s-3.823 14.031-8.703 14.031zm0-26.562C4.856 5.469 1.625 11.09 1.625 18s3.231 12.531 7.203 12.531S16.031 24.91 16.031 18S12.8 5.469 8.828 5.469z"
            ></path>
            
            {/* Left Eye - Iris (moving) */}
            <circle
              fill="#8899A6"
              cx={leftEye.irisX}
              cy={leftEye.irisY}
              r="4.96"
            ></circle>
            
            {/* Left Eye - Pupil (moving) */}
            <circle
              fill="#292F33"
              cx={leftEye.pupilX}
              cy={leftEye.pupilY}
              r="3.565"
            ></circle>
            
            {/* Left Eye - Highlight (moving) */}
            <circle
              fill="#F5F8FA"
              cx={leftEye.highlightX}
              cy={leftEye.highlightY}
              r="1.426"
            ></circle>

            {/* Right Eye - Outer shape (fixed) */}
            <ellipse fill="#F5F8FA" cx="27.234" cy="18" rx="7.953" ry="13.281"></ellipse>
            <path
              fill="#E1E8ED"
              d="M27.234 32.031c-4.88 0-8.703-6.163-8.703-14.031s3.823-14.031 8.703-14.031S35.938 10.132 35.938 18s-3.824 14.031-8.704 14.031zm0-26.562c-3.972 0-7.203 5.622-7.203 12.531c0 6.91 3.231 12.531 7.203 12.531S34.438 24.91 34.438 18S31.206 5.469 27.234 5.469z"
            ></path>
            
            {/* Right Eye - Iris (moving) */}
            <circle
              fill="#8899A6"
              cx={rightEye.irisX}
              cy={rightEye.irisY}
              r="4.96"
            ></circle>
            
            {/* Right Eye - Pupil (moving) */}
            <circle
              fill="#292F33"
              cx={rightEye.pupilX}
              cy={rightEye.pupilY}
              r="3.565"
            ></circle>
            
            {/* Right Eye - Highlight (moving) */}
            <circle
              fill="#F5F8FA"
              cx={rightEye.highlightX}
              cy={rightEye.highlightY}
              r="1.426"
            ></circle>
          </svg>
        </div>
      </div>
  );
}

