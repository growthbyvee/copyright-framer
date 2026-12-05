/**
 * Component override for displaying copyright information with customizable text and options.
 * *from growthbyvee*
 * [License](https://www.github.com/growthbyvee)
 */

import * as React from "react"
import { addPropertyControls, ControlType } from "framer"

const currentYear = new Date().getFullYear()

export function Copyright(props) {
    const {
        color,
        font,
        gap,
        hasString,
        text,
        togglePosition,
        yearOption,
        startYear,
    } = props

    const yearDisplay =
        yearOption === "single" ? currentYear : `${startYear}–${currentYear}`

    const containerStyle: React.CSSProperties = {
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        margin: "0",
        justifyContent: togglePosition === "L" ? "flex-start" : "flex-end",
        color: color,
        userSelect: "none",
        gap: hasString ? gap : 0,
        whiteSpace: "nowrap",
        ...font, // family, weight, size, line height, letter spacing, align, OpenType, variable axes
    }

    return (
        <div style={containerStyle}>
            {togglePosition === "L" && hasString && (
                <p key="left" style={{ margin: "0" }}>
                    {text}
                </p>
            )}
            <p
                key="year"
                style={{ margin: "0", gap: 0 }}
            >{`\xa9 ${yearDisplay}`}</p>
            {togglePosition === "R" && hasString && (
                <p key="right" style={{ margin: "0" }}>
                    {text}
                </p>
            )}
        </div>
    )
}

Copyright.defaultProps = {
    color: "#fff",
    font: { fontSize: "16px", lineHeight: "1.5em" },
    gap: 4,
    hasString: true,
    text: "Design Caffeine. All rights reserved",
    togglePosition: "R",
    yearOption: "single",
    startYear: 2000,
}

addPropertyControls(Copyright, {
    hasString: {
        type: ControlType.Boolean,
        title: "Show text",
        defaultValue: true,
        enabledTitle: "Show",
        disabledTitle: "Hide",
    },
    text: {
        type: ControlType.String,
        title: "Text",
        defaultValue: "Design Caffeine. All rights reserved",
        hidden: (props) => !props.hasString,
    },
    togglePosition: {
        type: ControlType.SegmentedEnum,
        title: "Position",
        defaultValue: "L",
        options: ["L", "R"],
        optionTitles: ["Left", "Right"],
        hidden: (props) => !props.hasString,
    },
    gap: {
        type: ControlType.Number,
        title: "Gap",
        defaultValue: 4,
        min: 0,
        max: 100,
        step: 1,
        unit: "px",
        hidden: (props) => !props.hasString,
    },
    yearOption: {
        type: ControlType.SegmentedEnum,
        title: "Year option",
        defaultValue: "single",
        options: ["single", "range"],
        optionTitles: ["Single", "Range"],
    },
    startYear: {
        type: ControlType.Number,
        title: "Start year",
        defaultValue: 2000,
        min: 1900,
        max: currentYear,
        step: 1,
        hidden: (props) => props.yearOption !== "range",
    },
    color: {
        type: ControlType.Color,
        title: "Color",
        defaultValue: "#fff",
    },
    // Native Framer font picker: same popup as Time & Date
    // (Font, Weight, Size, Line, Align, Direction, Letter, OpenType, Variable)
    font: {
        type: ControlType.Font,
        title: "Font",
        controls: "extended",
        displayTextAlignment: true,
        displayFontSize: true,
        defaultFontType: "sans-serif",
        defaultFontSize: "16px",
    },
})