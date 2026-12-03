"use client";

import _ from "lodash";
import Image from "next/image";

import { t, useContent } from "@/lib/api";

export default function Services({ locale }: any) {
  const content = useContent(locale);

  if (!content) {
    return <div className="loading">Loading...</div>;
  }

  const items = _.map([1, 2, 3, 4], (n) => {
    return {
      num: _.padStart(String(n), 2, "0"),
      title: t(content, `services.${n}.title`),
      text: t(content, `services.${n}.text`),
    };
  });

  return (
    <div className="services" id="services">
      <h4 className="section-title" id="title">
        {t(content, "services.title1")}{" "}
        <span className="orange">{t(content, "services.title2")}</span>
      </h4>
      <p className="section-sub">{t(content, "services.subtitle")}</p>
      <div className="services-list">
        {_.map(items, (item, index) => (
          <div className="service" key={index}>
            <div className="service-num">{item.num}</div>
            <h2>{item.title}</h2>
            <p>{item.text}</p>
            {index === 1 && (
              <Image
                src="/images/service-live.png"
                alt=""
                width={300}
                height={300}
                loading="eager"
              />
            )}
            <span className="service-more">click here</span>
          </div>
        ))}
      </div>
    </div>
  );
}
