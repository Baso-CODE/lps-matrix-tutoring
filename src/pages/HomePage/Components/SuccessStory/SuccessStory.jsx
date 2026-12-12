import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  MoveHorizontal,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import PropTypes from "prop-types";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import "swiper/css";
import { A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "./SuccessStory.css";
const successStories = [
  { image: "/images/success-story/testimoni-1.webp" },
  { image: "/images/success-story/testimoni-2.webp" },
  { image: "/images/success-story/testimoni-3.webp" },
  { image: "/images/success-story/testimoni-4.webp" },
  { image: "/images/success-story/testimoni-5.webp" },
  { image: "/images/success-story/testimoni-6.webp" },
  { image: "/images/success-story/testimoni-7.webp" },
  { image: "/images/success-story/testimoni-8.webp" },
  { image: "/images/success-story/testimoni-9.webp" },
  { image: "/images/success-story/testimoni-10.webp" },
  { image: "/images/success-story/testimoni-11.webp" },
  { image: "/images/success-story/testimoni-12.webp" },
  { image: "/images/success-story/Ahmad-Razzaq-Tohir.webp" },
  { image: "/images/success-story/Aisha-Zakka-Nariswari.webp" },
  { image: "/images/success-story/Aisya-Adriennelia-Celine-Cahyono.webp" },
  { image: "/images/success-story/Aisyah-Avisena-Juanda.webp" },
  { image: "/images/success-story/Alexandria-Haffianto.webp" },
  { image: "/images/success-story/Andi-Ainun-Mardiah.webp" },
  { image: "/images/success-story/Anggita-Meilani-Faiza.webp" },
  { image: "/images/success-story/Anggoro-Putri-Widya-Kartika.webp" },
  { image: "/images/success-story/Anisa-Masaad-Santi.webp" },
  { image: "/images/success-story/Challice-Chavella.webp" },
  { image: "/images/success-story/Chelsea-Nusantara-Simanjuntak.webp" },
  { image: "/images/success-story/Cynthia-siswa-Kenzo-Wijaya.webp" },
  { image: "/images/success-story/Darrel-Akhtar-Ramadhan.webp" },
  { image: "/images/success-story/Dinda-Salma-Djuwita.webp" },
  { image: "/images/success-story/Farah-Miyako-Emi-Joanna.webp" },
  { image: "/images/success-story/Imannia-Khairana.webp" },
  { image: "/images/success-story/Joanne-Vanesha-Gazali.webp" },
  { image: "/images/success-story/Johan-Sugio.webp" },
  { image: "/images/success-story/Kaori-Chandra-Bunawan.webp" },
  { image: "/images/success-story/Michelle-Debora-Farra-Handoko.webp" },
  { image: "/images/success-story/Muhammad-Bagas-Firjatullah.webp" },
  { image: "/images/success-story/Rafael-Jojo-Abuno.webp" },
  { image: "/images/success-story/Rafif-Arkana.webp" },
  { image: "/images/success-story/Renata-Brilian-Cantiqa-Fatimayra.webp" },
];

const SuccessStory = ({ city: cityProp }) => {
  const location = useLocation();
  const path = location.pathname;

  const swiperRef = useRef(null);
  const dialogRef = useRef(null);
  const imageStageRef = useRef(null);
  const previousFocusRef = useRef(null);
  const closeButtonRef = useRef(null);
  const isSwipingRef = useRef(false);

  const [selectedIndex, setSelectedIndex] = useState(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const [pagination, setPagination] = useState({
    current: 1,
    total: 1,
  });

  const totalStories = successStories.length;
  const isPopupOpen = selectedIndex !== null;

  let city = cityProp || "";

  if (!city && path.includes("/di/")) {
    city = path.split("/di/")[1];
    city = city.charAt(0).toUpperCase() + city.slice(1);
  }

  const getAltText = (index) =>
    `Testimoni ${
      index + 1
    } Bimbel & Les Privat UTBK, SIMAK UI, UTUL UGM bersama LPS Education${
      city ? " di " + city : ""
    }. Guru Privat UI, ITB, UGM, Kedokteran PTN Favorit.`;

  const formatNumber = (number) => String(number).padStart(2, "0");

  // Sinkronisasi pagination dengan posisi Swiper.
  const updatePagination = (swiper) => {
    if (!swiper || swiper.destroyed) return;

    setPagination({
      current: (swiper.snapIndex ?? 0) + 1,
      total: Math.max(swiper.snapGrid?.length || 1, 1),
    });
  };

  const handleSwiper = (swiper) => {
    swiperRef.current = swiper;
    updatePagination(swiper);
  };

  // Mencegah popup terbuka ketika sedang swipe.
  const openPopup = (index, event) => {
    if (isSwipingRef.current && event.detail !== 0) {
      return;
    }

    previousFocusRef.current = event.currentTarget;

    setIsZoomed(false);
    setSelectedIndex(index);
  };

  const closePopup = () => {
    dialogRef.current?.close();
  };

  const handleDialogClose = () => {
    setSelectedIndex(null);
    setIsZoomed(false);

    previousFocusRef.current?.focus({
      preventScroll: true,
    });
  };

  // Navigasi gambar di dalam popup.
  const changeImage = (direction) => {
    if (!totalStories) return;

    setIsZoomed(false);

    setSelectedIndex((current) => {
      if (current === null) return null;

      return (current + direction + totalStories) % totalStories;
    });
  };

  // Native dialog dan body scroll lock.
  useEffect(() => {
    const dialog = dialogRef.current;

    if (!isPopupOpen || !dialog) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    closeButtonRef.current?.focus({
      preventScroll: true,
    });

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isPopupOpen]);

  // Reset scroll setiap berpindah gambar atau zoom.
  useEffect(() => {
    imageStageRef.current?.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });
  }, [selectedIndex, isZoomed]);

  const handleDialogKeyDown = (event) => {
    if (isZoomed) return;

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      changeImage(-1);
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      changeImage(1);
    }
  };

  const activeStory =
    selectedIndex !== null ? successStories[selectedIndex] : null;

  return (
    <section
      className="container-succes-story-home"
      aria-label="Success Story LPS Education">
      {/* SECTION HEADER */}
      <div className="success-story-header">
        <div className="success-story-title-container">
          <span className="ss-eyebrow">JEJAK PRESTASI ALUMNI</span>

          <h2 className="success-story-title">Success Story</h2>
        </div>

        <Link
          to="/testimoni-lps#success-story"
          className="success-story-button">
          <span>More</span>
          <ArrowUpRight size={17} strokeWidth={2} />
        </Link>
      </div>

      <p className="success-story-description">
        Temukan kisah inspiratif para alumni{" "}
        <span className="color-d2b04c-description">LPS Education</span> yang
        telah mencapai impian mereka di kampus-kampus ternama. Setiap pengalaman
        mengajarkan kita bagaimana belajar dengan tekun dan mencapai tujuan
        akademis dengan{" "}
        <span className="color-d2b04c-description">percaya diri!</span>
      </p>

      {/* SWIPER GALLERY */}
      <div className="ss-slider-container">
        <Swiper
          className="ss-swiper"
          modules={[A11y]}
          slidesPerView={1.15}
          slidesPerGroup={1}
          spaceBetween={12}
          speed={400}
          rewind={true}
          grabCursor={true}
          watchOverflow={true}
          preventClicks={true}
          preventClicksPropagation={true}
          threshold={8}
          onSwiper={handleSwiper}
          onSlideChange={updatePagination}
          onResize={updatePagination}
          onUpdate={updatePagination}
          onSnapGridLengthChange={updatePagination}
          onTouchStart={() => {
            isSwipingRef.current = false;
          }}
          onSliderMove={() => {
            isSwipingRef.current = true;
          }}
          a11y={{
            enabled: true,
            slideLabelMessage: "{{index}} dari {{slidesLength}}",
          }}
          breakpoints={{
            480: {
              slidesPerView: 2,
              spaceBetween: 14,
            },
            768: {
              slidesPerView: 2,
              spaceBetween: 18,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 22,
            },
          }}>
          {successStories.map((item, index) => (
            <SwiperSlide key={`${item.image}-${index}`}>
              <div className="ss-glass-card">
                <button
                  type="button"
                  className="ss-image-button"
                  onPointerDown={() => {
                    isSwipingRef.current = false;
                  }}
                  onClick={(event) => openPopup(index, event)}
                  aria-label={`Perbesar success story ${index + 1}`}
                  aria-haspopup="dialog">
                  <img
                    src={item.image}
                    alt={getAltText(index)}
                    className="success-story-image"
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />

                  <span className="ss-expand-button" aria-hidden="true">
                    <Maximize2 size={18} strokeWidth={2} />
                  </span>
                </button>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* CUSTOM LIQUID GLASS NAVIGATION */}
      {pagination.total > 1 && (
        <div className="ss-navigation">
          <button
            type="button"
            className="ss-nav-button"
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label="Testimoni sebelumnya">
            <ChevronLeft size={23} strokeWidth={2} />
          </button>

          <div className="ss-pagination" aria-live="polite">
            <div className="ss-pagination-number">
              <strong>{formatNumber(pagination.current)}</strong>

              <span>/</span>

              <span>{formatNumber(pagination.total)}</span>
            </div>

            <div className="ss-progress-track" aria-hidden="true">
              <div
                className="ss-progress-bar"
                style={{
                  width: `${(pagination.current / pagination.total) * 100}%`,
                }}
              />
            </div>
          </div>

          <button
            type="button"
            className="ss-nav-button ss-nav-next"
            onClick={() => swiperRef.current?.slideNext()}
            aria-label="Testimoni berikutnya">
            <ChevronRight size={23} strokeWidth={2} />
          </button>
        </div>
      )}

      <div className="ss-slider-information">
        <MoveHorizontal size={16} strokeWidth={1.8} aria-hidden="true" />

        <p>Geser untuk melihat lainnya. Klik gambar untuk memperbesar.</p>
      </div>

      {/* LIGHTBOX POPUP */}
      <dialog
        ref={dialogRef}
        className="ss-lightbox"
        aria-labelledby="ss-lightbox-title"
        onClose={handleDialogClose}
        onKeyDown={handleDialogKeyDown}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closePopup();
          }
        }}>
        {activeStory && (
          <div className="ss-lightbox-content">
            {/* POPUP HEADER */}
            <div className="ss-lightbox-header">
              <div className="ss-lightbox-heading">
                <h3 id="ss-lightbox-title">Success Story</h3>

                <span>
                  {selectedIndex + 1} dari {totalStories}
                </span>
              </div>

              <div className="ss-lightbox-actions">
                <button
                  type="button"
                  className="ss-lightbox-control"
                  onClick={() => setIsZoomed((current) => !current)}
                  aria-label={isZoomed ? "Perkecil gambar" : "Perbesar gambar"}
                  aria-pressed={isZoomed}>
                  {isZoomed ? (
                    <ZoomOut size={21} strokeWidth={2} />
                  ) : (
                    <ZoomIn size={21} strokeWidth={2} />
                  )}
                </button>

                <button
                  ref={closeButtonRef}
                  type="button"
                  className="ss-lightbox-control ss-close-button"
                  onClick={closePopup}
                  aria-label="Tutup popup">
                  <X size={22} strokeWidth={2} />
                </button>
              </div>
            </div>

            {/* POPUP IMAGE */}
            <div
              ref={imageStageRef}
              className={`ss-lightbox-image-stage ${
                isZoomed ? "is-zoomed" : ""
              }`}
              tabIndex={0}
              aria-label="Area gambar testimoni">
              <img
                key={activeStory.image}
                src={activeStory.image}
                alt={getAltText(selectedIndex)}
                className="ss-lightbox-image"
                decoding="async"
                draggable={false}
              />
            </div>

            {/* POPUP NAVIGATION */}
            <div className="ss-lightbox-footer">
              <button
                type="button"
                className="ss-lightbox-control"
                onClick={() => changeImage(-1)}
                disabled={totalStories <= 1}
                aria-label="Gambar sebelumnya">
                <ChevronLeft size={23} strokeWidth={2} />
              </button>

              <div className="ss-lightbox-counter" aria-live="polite">
                <strong>{formatNumber(selectedIndex + 1)}</strong>

                <span>/</span>

                <span>{formatNumber(totalStories)}</span>
              </div>

              <button
                type="button"
                className="ss-lightbox-control"
                onClick={() => changeImage(1)}
                disabled={totalStories <= 1}
                aria-label="Gambar berikutnya">
                <ChevronRight size={23} strokeWidth={2} />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};

SuccessStory.propTypes = {
  city: PropTypes.string,
};

export default SuccessStory;
