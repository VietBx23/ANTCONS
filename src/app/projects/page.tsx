"use client";

import { useState } from "react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { projects, projectCategories } from "@/lib/data";
import { motion, AnimatePresence } from "framer-motion";

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("Tất cả");

  const filteredProjects =
    activeCategory === "Tất cả"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="bg-background pt-16">
      <section className="bg-secondary">
        <div className="container px-4 md:px-6 py-16 text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
            Dự Án Của Chúng Tôi
          </h1>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-4">
            Khám phá những công trình chất lượng, đa dạng mà Antcons đã kiến
            tạo.
          </p>
        </div>
      </section>

      <section>
        <div className="container px-4 md:px-6">
          <div className="flex justify-center flex-wrap gap-2 mb-12">
            {projectCategories.map((category) => (
              <Button
                key={category.name}
                variant={activeCategory === category.name ? "default" : "outline"}
                onClick={() => setActiveCategory(category.name)}
                className="gap-2"
              >
                {category.icon && <category.icon className="h-4 w-4" />}
                {category.name}
              </Button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Card className="overflow-hidden group h-full">
                    <CardContent className="p-0">
                      <div className="relative aspect-video">
                        <Image
                          src={project.imageId}
                          alt={project.title}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                      </div>
                      <div className="p-6">
                        <Badge variant="secondary">{project.category}</Badge>
                        <h3 className="font-headline text-xl font-bold mt-2 mb-3">
                          {project.title}
                        </h3>
                        <div className="text-sm text-muted-foreground space-y-2">
                           <p><strong>Diện tích:</strong> {project.info.area}</p>
                           <p><strong>Thời gian:</strong> {project.info.duration}</p>
                           <p><strong>Vị trí:</strong> {project.info.location}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
           {filteredProjects.length === 0 && (
            <div className="text-center py-16 text-muted-foreground">
              <p>Không có dự án nào trong danh mục này.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
