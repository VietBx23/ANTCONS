
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { projects, projectCategories } from "@/lib/data";
import { motion, AnimatePresence } from "framer-motion";
import placeholderImagesData from "@/lib/placeholder-images.json";
import { Calendar, Maximize, MapPin } from "lucide-react";

const placeholderImages = placeholderImagesData.placeholderImages;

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
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl"
          >
            Dự Án Của Chúng Tôi
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-4"
          >
            Khám phá những công trình chất lượng, đa dạng mà Antcons đã kiến
            tạo.
          </motion.p>
        </div>
      </section>

      <section>
        <div className="container px-4 md:px-6">
          <div className="flex justify-center flex-wrap gap-2 mb-12">
            {projectCategories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.05 }}
              >
                <Button
                  variant={activeCategory === category.name ? "default" : "outline"}
                  onClick={() => setActiveCategory(category.name)}
                  className="gap-2"
                >
                  {category.icon && <category.icon className="h-4 w-4" />}
                  {category.name}
                </Button>
              </motion.div>
            ))}
          </div>

          <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredProjects.map((project, index) => {
                 const projectImage = placeholderImages.find(
                    (img) => img.id === project.imageId
                  ) || { imageUrl: project.imageId };

                 return (
                <motion.div
                  key={`${activeCategory}-${project.title}`}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                >
                  <Card className="overflow-hidden group h-full flex flex-col bg-card border">
                     <Link href={`/projects/${project.slug}`} className="flex flex-col flex-grow">
                        <CardContent className="p-0 flex-grow flex flex-col">
                          <div className="relative aspect-video">
                            <Image
                              src={projectImage.imageUrl}
                              alt={project.title}
                              data-ai-hint={project.title.toLowerCase().split(' ').slice(0, 2).join(' ')}
                              fill
                              className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                            <Badge variant="secondary" className="absolute top-3 left-3">{project.category}</Badge>
                          </div>
                          <div className="p-6 flex flex-col flex-grow">
                            <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                              {project.title}
                            </h3>
                            <div className="text-sm text-muted-foreground space-y-3 mt-auto">
                              <div className="flex items-center gap-2">
                                <Maximize className="w-4 h-4 text-primary"/>
                                <span><strong>Diện tích:</strong> {project.info.area}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-primary"/>
                                <span><strong>Thời gian:</strong> {project.info.duration}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-primary"/>
                                <span><strong>Vị trí:</strong> {project.info.location}</span>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Link>
                  </Card>
                </motion.div>
              )})}
            </AnimatePresence>
          </motion.div>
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

    