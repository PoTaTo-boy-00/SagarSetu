import React from "react";

interface IncoisTextIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number; // Height of the SVG
  fill?: string; // Color of the text
  fontWeight?: string; // e.g., "normal", "bold", "bolder", "lighter", "100" to "900"
}

export const IncoisTextIcon = React.forwardRef<
  SVGSVGElement,
  IncoisTextIconProps
>(
  (
    {
      size = 24,
      fill = "currentColor",
      fontWeight = "bold",
      className,
      ...props
    },
    ref
  ) => {
    // The viewBox is set to accommodate the text.
    // Width is estimated based on common font proportions.
    // You might need to adjust 'x' and 'y' for perfect centering or specific alignment.
    const estimatedWidth = (size / 24) * 120; // Roughly 5 times the height for 5 letters + spacing

    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        width={estimatedWidth} // Set width based on size prop for flexibility
        height={size}
        viewBox="0 0 120 24" // A viewBox that roughly fits "INCOIS" text horizontally
        className={className}
        {...props}
      >
        <text
          x="0" // Start at the left edge of the viewBox
          y="20" // Position text baseline within the viewBox (adjust for centering)
          fontSize="35" // Fill the height of the viewBox for the text
          fontFamily="Arial, Helvetica, sans-serif" // Common sans-serif font
          fontWeight={fontWeight}
          fill={fill}
        >
          INCOIS
        </text>
      </svg>
    );
  }
);

IncoisTextIcon.displayName = "IncoisTextIcon";
