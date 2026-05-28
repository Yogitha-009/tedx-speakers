// import {allSpeakers} from "../data/MockSpeaker";

// export const getSpeakerByYear = (year: number) => {
//     return allSpeakers.filter(speaker => speaker.year === year);
// }

// export const getCurrentSpeakers = () => {
//     return allSpeakers.filter(speaker=>speaker.year===2026).filter(speaker => speaker.isPublished);
// }

// export const getPastSpeakers = () => {
//     return allSpeakers.filter(speaker=>speaker.year!==2026).filter(speaker => speaker.isPublished);
// }


import { Speaker } from "../types/Speaker";

export const fetchAllSpeakers = async (): Promise<Speaker[]> => {

    try {

        const response = await fetch("/api/speakers");

        if (!response.ok) {
            throw new Error("Failed to fetch speakers");
        }

        const result = await response.json();

        if (
            !result.success ||
            !Array.isArray(result.data)
        ) {
            throw new Error("Invalid API response");
        }

        const cleanedSpeakers: Speaker[] = result.data

            .filter((speaker: any) => {

                return (
                    speaker.name &&
                    (speaker.title || speaker.talkTitle) &&
                    (
                        speaker.body ||
                        speaker.bio ||
                        speaker.talkDescription
                    )
                );

            })

            .map((speaker: any) => ({

                _id:
                    speaker._id ||
                    crypto.randomUUID(),

                name:
                    speaker.name,

                image:
                    speaker.image ||
                    "/speakerImages/defaultSpeaker.png",

                title:
                    speaker.title ||
                    speaker.talkTitle,

                body:
                    speaker.body ||
                    speaker.bio ||
                    speaker.talkDescription,

                year:
                    speaker.year || 2026,

                isPublished:
                    speaker.isPublished ?? false,

            }));

        return cleanedSpeakers;

    } catch (error) {

        console.error(
            "Error fetching speakers:",
            error
        );

        return [];
    }
};

export const getCurrentSpeakers = async (): Promise<Speaker[]> => {

    const speakers = await fetchAllSpeakers();

    return speakers.filter(

        (speaker: Speaker) =>

            speaker.year === 2026 &&
            speaker.isPublished

    );
};

export const getPastSpeakers = async (): Promise<Speaker[]> => {

    const speakers = await fetchAllSpeakers();

    return speakers.filter(

        (speaker: Speaker) =>

            speaker.year !== 2026 &&
            speaker.isPublished

    );
};

export const getSpeakerByYear = async (
    year: number
): Promise<Speaker[]> => {

    const speakers = await fetchAllSpeakers();

    return speakers.filter(

        (speaker: Speaker) =>

            speaker.year === year

    );
};