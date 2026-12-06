import React from "react";

// Une phrase traduite avec des éléments mis en forme : « Pour %1$s, tapez
// %2$s. » et les éléments à mettre à la place de %1$s, %2$s... Les
// traducteurs gardent ainsi toute la phrase, dans leur ordre.
export function format(text, ...elements) {
    return text.split(/(%\d+\$s)/).map((part, index) => {
        const match = /^%(\d+)\$s$/.exec(part);
        return match ? <React.Fragment key={index}>{elements[Number(match[1]) - 1]}</React.Fragment> : part;
    });
}
