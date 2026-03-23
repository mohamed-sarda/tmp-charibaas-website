'use client';
import { fadeUpAnimation } from '@/data/animation';
import useWhileInView from '@/hooks/useWhileInView';
import { motion } from 'framer-motion';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';

// chart

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
const Chart = ({ locale }) => {
  const values = [120, 108, 132, 128, 146, 139, 155];
  const now = new Date();
  const data = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now);
    d.setDate(now.getDate() - (6 - i));
    const name = new Intl.DateTimeFormat(locale || 'en', {
      weekday: 'short',
    }).format(d);
    return { name, uv: values[i] };
  });

  const TinyTooltip = ({ active, payload, label }) => {
    if (!active || !payload || !payload.length) return null;
    const val = payload[0].value;
    return (
      <div
        style={{
          backgroundColor: '#153D63',
          color: '#fff',
          borderRadius: 8,
          padding: '6px 8px',
          fontSize: 12,
          boxShadow: '0 8px 20px rgba(0,0,0,0.25)',
        }}
      >
        <div style={{ opacity: 0.8, marginBottom: 2 }}>{label}</div>
        <div style={{ fontWeight: 600 }}>{val.toLocaleString(locale)}</div>
      </div>
    );
  };

  return (
    <ResponsiveContainer width="100%" height="100%" className="recharts-wrapper">
      <AreaChart
        data={data}
        margin={{
          top: 5,
          right: 0,
          left: 6,
          bottom: -4,
        }}
      >
        <CartesianGrid stroke="#E5E7EB" strokeDasharray="3 3" vertical={false} />
        <XAxis
          dataKey="name"
          axisLine={false}
          tickLine={false}
          tick={{
            fontSize: 10,
            fill: '#9CA3AF',
            dy: 6,
          }}
          interval={0}
          className="text-xs"
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 10, fill: '#9CA3AF' }}
          tickCount={4}
          width={28}
          domain={[
            dataMin => Math.floor((dataMin - 10) / 10) * 10,
            dataMax => Math.ceil((dataMax + 10) / 10) * 10,
          ]}
        />
        <Tooltip content={<TinyTooltip />} cursor={{ fill: 'rgba(241, 136, 0, 0.08)' }} />
        <Area
          type="monotone"
          dataKey="uv"
          stroke="#F18800"
          fill="url(#colorGradient)"
          strokeWidth={2}
          dot={false}
          isAnimationActive
          animationDuration={700}
          activeDot={{
            r: 3.5,
            fill: '#F18800',
            strokeWidth: 2,
            stroke: '#fff',
          }}
        />
        <defs>
          <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F18800" stopOpacity={0.28} />
            <stop offset="100%" stopColor="#F18800" stopOpacity={0.06} />
          </linearGradient>
        </defs>
      </AreaChart>
    </ResponsiveContainer>
  );
};

const Card = ({ title, price, desc, bgColor, isWhite, currency, badge, locale }) => {
  const [displayPrice, setDisplayPrice] = useState(price - 50);

  useEffect(() => {
    const duration = 2000;
    const startTime = performance.now();
    const startValue = price - 50;
    const endValue = price;

    const step = currentTime => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const current = Math.floor(startValue + progress * (endValue - startValue));

      setDisplayPrice(current);

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [price]);

  return (
    <div
      className={`group relative overflow-hidden rounded-3xl cursor-pointer transition-all duration-500 hover:shadow-card-hover hover:-translate-y-2 ${
        isWhite ? 'bg-gray-600 border border-gray-200/60 shadow-card' : 'shadow-card'
      }`}
      style={{
        backgroundColor: isWhite ? 'white' : bgColor,
        background: !isWhite
          ? `linear-gradient(135deg, ${bgColor} 0%, ${bgColor}dd 100%)`
          : '#EDF8FF',
      }}
    >
      {/* Content container */}
      <div className="relative z-10 p-4 md:p-6 flex flex-col justify-between h-full">
        {/* Header section */}
        <div className="flex items-center justify-between gap-2 mb-6">
          <div className="inline-flex items-center gap-3">
            <div className={`relative ${isWhite ? 'text-primary-500' : 'text-white/90'}`}>
              <div
                className={`w-3 h-3 rounded-full ${isWhite ? 'bg-primary-100' : 'bg-white/20'} flex items-center justify-center`}
              >
                <div
                  className={`w-1.5 h-1.5 rounded-full ${isWhite ? 'bg-primary' : 'bg-white'} animate-pulse`}
                />
              </div>
            </div>
            <span
              className={`text-xs font-semibold uppercase tracking-wider ${
                isWhite ? 'text-gray-600' : 'text-white/80'
              }`}
            >
              {title}
            </span>
          </div>

          <div
            className={`flex items-center gap-1 text-xs ${
              isWhite ? 'text-accent-600' : 'text-white/90'
            }`}
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z"
                clipRule="evenodd"
              />
            </svg>
            <span className="font-bold">+12.5%</span>
          </div>
        </div>

        {/* Main price display */}
        <div className="flex flex-col">
          <div className="group-hover:scale-105 transition-transform duration-300">
            <p
              className={`text-2xl md:text-4xl xl:text-5xl font-bold leading-none mb-2 ${isWhite ? 'text-gray-900' : 'text-white'}`}
            >
              {displayPrice.toLocaleString(locale)}
            </p>
            <div className="flex items-center gap-2">
              <span
                className={`text-sm font-semibold ${isWhite ? 'text-gray-500' : 'text-white/70'}`}
              >
                {currency}
              </span>
              <span
                className={`text-xs px-2 py-1 rounded-full ${isWhite ? 'bg-dark/20 text-white' : 'bg-white/20 text-white/90'}`}
              >
                {badge}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const DataIntegration = () => {
  const ref = useRef(null);
  const controlAnimation = useWhileInView(ref);
  const ref2 = useRef(null);
  const controlAnimation2 = useWhileInView(ref2);
  const t = useTranslations('dataIntegration');
  const locale = useLocale();
  const CardsData = [
    {
      key: 'totalTransactionVolume',
      price: 53268,
      bgColor: '#D9E0C5',
      isWhite: true,
    },
    { key: 'accountBalances', price: 121339.38, bgColor: '#EB6C43' },
    { key: 'totalRevenue', price: 1720316, bgColor: '#11314F' },
  ];
  return (
    <section className="mx-auto max-xl:px-5 xl:max-w-[1100px] dark:bg-dark-300">
      <motion.div initial="initial" ref={ref} animate={controlAnimation} variants={fadeUpAnimation}>
        <motion.figure
          initial="initial"
          ref={ref2}
          animate={controlAnimation2}
          variants={fadeUpAnimation}
        >
          <div className="bg-gray/20 boxShadow border border-dark/10 rounded-2xl md:p-8 p-6 w-full flex flex-col gap-8">
            <h3 className="text-dark dark:text-dark font-extrabold">{t('title')}</h3>
            <div className="grid xl:grid-cols-3 md:grid-cols-2 grid-cols-1 xl:gap-4 gap-4 justify-center">
              {CardsData &&
                CardsData.map((data, idx) => (
                  <Card
                    key={idx}
                    title={t(`cards.${data.key}.title`)}
                    desc={t(`cards.${data.key}.desc`)}
                    price={data.price}
                    bgColor={data.bgColor}
                    isWhite={data.isWhite}
                    currency={t('currency')}
                    badge={t('badge')}
                    locale={locale}
                  />
                ))}
            </div>
            {/* chart */}
            <div className="md:mt-0 w-full relative">
              {/* Chart Header */}
              <div className="mb-4 px-1">
                <h4 className="text-[#667085] dark:text-[#667085] font-medium">
                  {t('chart.title')}
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {t('chart.subtitle')}
                </p>
              </div>

              {/* Chart Container */}
              <div className="bg-white dark:bg-dark-200 rounded-xl border border-gray-200 dark:border-gray-700 p-4 md:p-6 shadow-sm">
                <div className="w-full h-[200px] sm:h-[250px] md:h-[300px] lg:h-[350px]">
                  <Chart locale={locale} />
                </div>
              </div>
            </div>
          </div>
        </motion.figure>
      </motion.div>
    </section>
  );
};

export default DataIntegration;
