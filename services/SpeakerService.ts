import {allSpeakers} from "../data/MockSpeaker";

export const getSpeakerByYear = (year: number) => {
    return allSpeakers.filter(speaker => speaker.year === year);
}

export const getCurrentSpeakers = () => {
    return allSpeakers.filter(speaker=>speaker.year===2026).filter(speaker => speaker.isPublished);
}

export const getPastSpeakers = () => {
    return allSpeakers.filter(speaker=>speaker.year!==2026).filter(speaker => speaker.isPublished);
}