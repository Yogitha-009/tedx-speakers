import { getCurrentSpeakers } from "../../services/SpeakerService";
import { getPastSpeakers } from "../../services/SpeakerService";

export default function SpeakersPage() {
    const currentSpeakers = getCurrentSpeakers();

    return (
        <div>
            <div>
            <h1>Current Speakers</h1>
            <ul>
                {currentSpeakers.map((speaker) => (
                    <li key={speaker.name}>
                        <img src={speaker.image} alt={speaker.name} />
                        <h2>{speaker.name}</h2>
                        <p>{speaker.title}</p>
                        <p>{speaker.body}</p>
                    </li>
                ))}
            </ul>
            </div>
            <div>
            <h1>Past Speakers</h1>
            <ul>
                {getPastSpeakers().map((speaker) => (
                    <li key={speaker.name}>
                        <img src={speaker.image} alt={speaker.name} />
                        <h2>{speaker.name}</h2>
                        <p>{speaker.title}</p>
                        <p>{speaker.body}</p>
                    </li>
                ))}
            </ul>
            </div>
        </div>
    );
}