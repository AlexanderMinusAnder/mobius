import "./Realisations.css";
import { useEffect, useRef } from "react";
import useCurrentLanguage from "../hooks/useCurrentLanguage";
import theoutcast from "../assets/musics/theoutcast.mp3";
import theoutcastcover from "../assets/images/theoutcast.png";
import againstthewind from "../assets/musics/againstthewind.mp3";
import againstthewindcover from "../assets/images/againstthewind.png";
import finaldestination from "../assets/musics/finaldestination.mp3";
import finaldestinationcover from "../assets/images/finaldestination.png";

function Realisations() {
  const home = useCurrentLanguage().home;

  const audios = useRef<HTMLAudioElement[] | null[]>([]);

  const playAudio = (index: number) => {
    const audioList = audios.current;

    audioList.forEach((audio, i) => {
      if (audio && i !== index) {
        audio.pause();
        audio.currentTime = 0;
      }
    });
  };

  return (
    <>
      <div className="music">
        <h1 className="title">{home.realization_title}</h1>

        <div className="music__container">
          <div className="music__tab">
            <div className="music__single">
              <img src={theoutcastcover} className="cover" />
              <audio
                ref={(e) => {
                  audios.current[0] = e;
                }}
                controls
                controlsList="nodownload"
                onPlay={() => playAudio(0)}
              >
                <source src={theoutcast} type="audio/mpeg" />
              </audio>
            </div>

            <div className="lyrics">
              <p>
                And another outcast runs away from the world !<br /> And another
                outcast’s runnin’ away !<br /> And another outcast runs away
                from the world !<br /> And another outcast’s runnin’ away !
              </p>
              <p>
                Who the hell said that he cannot make it ?<br /> Who is it that
                leads him through the exit ?<br /> Nobody told him that he
                belongs here,
                <br />
                Nobody showed him there’s nothing to fear !<br /> All they want
                is to be king for a day,
                <br /> No matter why, they believe they can stay !<br />
                All these fools lookin’ for victims to blame,
                <br /> Rise and fall, it’s all part of the game !
              </p>
              <p>
                Do you expect another threat ?<br /> Isn’t your journey over yet ?<br />
                Forget this nonsense from the past,<br /> Let’s give a chance to an
                outcast !
              </p>
            </div>
          </div>

          <div className="music__single">
            <img src={againstthewindcover} className="cover" />
            <audio
              ref={(e) => {
                audios.current[1] = e;
              }}
              controls
              controlsList="nodownload"
              onPlay={() => playAudio(1)}
            >
              <source src={againstthewind} type="audio/mpeg" />
            </audio>
          </div>

          <div className="music__single">
            <img src={finaldestinationcover} className="cover" />
            <audio
              ref={(e) => {
                audios.current[2] = e;
              }}
              controls
              controlsList="nodownload"
              onPlay={() => playAudio(2)}
            >
              <source src={finaldestination} type="audio/mpeg" />
            </audio>
          </div>
        </div>

        <p className="music__text">
          {home.realization_text}{" "}
          <a href="https://soundcloud.com/moebius-812741817" target="_blank">
            SoundCloud
          </a>
        </p>
      </div>
    </>
  );
}

export default Realisations;
