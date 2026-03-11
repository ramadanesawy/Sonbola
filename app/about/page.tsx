"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, Leaf, Search, Bug, Pill } from "lucide-react";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

export default function AboutPage() {
  const router = useRouter();

  const features = [
    {
      icon: <Search className="w-8 h-8 text-brand-500" />,
      title: "تحديد النباتات",
      description:
        "ارفع أي صورة نبات واحصل على تحديد فوري للنوع مع معلومات مفصلة.",
    },
    {
      icon: <Bug className="w-8 h-8 text-brand-500" />,
      title: "كشف الأمراض",
      description:
        "اكتشف الأمراض الشائعة للنباتات والفطريات وأضرار الآفات مبكراً بتحليل الذكاء الاصطناعي.",
    },
    {
      icon: <Pill className="w-8 h-8 text-brand-500" />,
      title: "نصائح العلاج",
      description: "احصل على خطط عناية شخصية وتوصيات علاج لنباتاتك.",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "رفع أو وصف",
      description: "شارك صورة أو وصف أعراض نباتك",
    },
    {
      number: "02",
      title: "تحليل الذكاء الاصطناعي",
      description: "ذكاؤنا الاصطناعي يحلل الصورة والنص للمشاكل",
    },
    {
      number: "03",
      title: "احصل على النصيحة",
      description: "احصل على رؤى قابلة للتنفيذ وتوصيات العناية",
    },
  ];

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Button variant="ghost" onClick={() => router.back()} className="mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" />
          رجوع
        </Button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <Leaf className="w-16 h-16 text-brand-500 mx-auto mb-4" />
          <h1 className="text-4xl font-bold mb-4">حول سنبلة</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            تحليل صحة النباتات بالذكاء الاصطناعي في متناول يديك
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid md:grid-cols-3 gap-6 mb-16"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              className="p-6 rounded-xl bg-gray-50 dark:bg-surface-800 border border-gray-200 dark:border-surface-600"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-400">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-bold text-center mb-8">كيف يعمل</h2>
          <div className="flex flex-col md:flex-row justify-between gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                className="flex-1 text-center"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <div className="text-5xl font-bold text-brand-500/20 mb-4">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="p-8 rounded-xl bg-brand-500/10 border border-brand-500/20"
        >
          <h2 className="text-2xl font-bold mb-4">
            مدعوم بالذكاء الاصطناعي المتقدم
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            سنبلة يستخدم نماذج رؤية ذكاء اصطناعي متقدمة مدربة على ملايين الصور
            النباتية لتوفير تحديد دقيق واكتشاف الأمراض. نظامنا يتعلم باستمرار من
            خبراء علم النبات وأطباء النبات لتقديم نصائح موثوقة وقابلة للتنفيذ
            لعناية النباتات وعلاجها.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
