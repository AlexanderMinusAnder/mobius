import "./Home.css";
import guitare1 from "../assets/images/guitare1.jpeg";
import guitare2 from "../assets/images/guitare2.jpeg";
import theoutcast from "../assets/musics/theoutcast.mp3";
import theoutcastcover from "../assets/images/theoutcast.png";
import againstthewind from "../assets/musics/againstthewind.mp3";
import againstthewindcover from "../assets/images/againstthewind.png";
import finaldestination from "../assets/musics/finaldestination.mp3";
import finaldestinationcover from "../assets/images/finaldestination.png";
import article1 from "../assets/images/article1.jpg";
import article2 from "../assets/images/article2.jpeg";
import distopia from "../assets/images/distopia.jpg";
import mobius from "../assets/images/mobius.jpg";
import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";
import useCurrentLanguage from "../hooks/useCurrentLanguage";

function Home() {
  useEffect(() => {
    window.scroll(0, 0);
  });

  const home = useCurrentLanguage().home;
  const navbar = useCurrentLanguage().navbar;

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
      <div className="info">
        <h1 className="title">{home.title}</h1>

        <div className="info__intro">
          <img src={mobius} className="info__intro--image" />
          <p>{navbar}</p>
        </div>

        {/* <div className='info__article'>
            <div className='info__article--category'>
              <img src={guitare1} />
            </div>
            <div className='info__article--category'>
              <p>{home.article.article1}</p>
              <p>{home.article.article2}</p>
            </div>
          </div>

          <div className='info__article'>
            <div className='info__article--category'>
              <p>{home.article.article3}</p>
              <p>{home.article.article4}</p>
            </div>
            <div className='info__article--category'>
              <img src={guitare2} />
            </div>
          </div> */}

        <div className="info__description">
          <div className="info__description--part">
            <div className="info__description--pic">
              <img className="info__pic" src={article1} />
            </div>
            <div className="info__description--text">
              <p>{home.article.article2}</p>
            </div>
          </div>

          <div className="info__description--part">
            <div className="info__description--text">
              <p>{home.article.article3}</p>
            </div>
            <div className="info__description--pic">
              <img className="info__pic" src={article2} />
            </div>
          </div>

          <div className="info__description--catchphrase">
            <p>{home.article.article4}</p>
            <img src={distopia} />
          </div>
        </div>
      </div>

      {/* <div className="music">
        <h1 className="title">{home.realization_title}</h1>

        <div className="music__container">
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
      </div> */}
    </>
  );
}

export default Home;
