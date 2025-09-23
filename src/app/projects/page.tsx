
"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Pagination, PaginationContent, PaginationItem, PaginationPrevious, PaginationNext, PaginationLink } from "@/components/ui/pagination";
import { projects, projectCategories } from "@/lib/data";
import { motion, AnimatePresence } from "framer-motion";
import placeholderImagesData from "@/lib/placeholder-images.json";
import { Calendar, Maximize, MapPin, Search } from "lucide-react";
import { MotionDiv } from "@/components/motion-div";
import { variants } from "@/lib/animations";

const placeholderImages = placeholderImagesData.placeholderImages;
const PROJECTS_PER_PAGE = 6;

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("Tất cả");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const heroImage = placeholderImages.find(img => img.id === 'metal-bg');

  const filteredProjects = useMemo(() => {
    let allProjects = projects;
    if (activeCategory !== "Tất cả") {
      allProjects = allProjects.filter((p) => p.category === activeCategory);
    }
    if (searchTerm) {
      allProjects = allProjects.filter((p) =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    return allProjects;
  }, [activeCategory, searchTerm]);

  const totalPages = Math.ceil(filteredProjects.length / PROJECTS_PER_PAGE);
  const paginatedProjects = filteredProjects.slice(
    (currentPage - 1) * PROJECTS_PER_PAGE,
    currentPage * PROJECTS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  return (
    <div className="bg-background">
      <section className="relative h-[50vh] flex items-center justify-center text-center text-white">
        <div className="absolute inset-0 bg-black/50 z-10" />
        <Image
          src={heroImage?.imageUrl || "https://picsum.photos/seed/projects-hero/1920/1080"}
          alt={heroImage?.alt || "Crane at a construction site"}
          data-ai-hint={heroImage?.imageHint || "crane construction"}
          fill
          className="object-cover"
          priority
        />
        <div className="container relative z-20 px-4 md:px-6">
          <MotionDiv 
            initial="hidden"
            animate="visible"
            transition={{ staggerChildren: 0.2 }}
            className="max-w-4xl mx-auto space-y-4"
          >
            <MotionDiv variants={variants}>
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                Dự Án Của Chúng Tôi
              </h1>
            </MotionDiv>
            <MotionDiv variants={variants}>
              <p className="mx-auto max-w-[700px] text-white/90 md:text-xl">
                Khám phá những công trình chất lượng, đa dạng mà Antcons đã kiến
                tạo.
              </p>
            </MotionDiv>
          </MotionDiv>
        </div>
      </section>

      <section>
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-12">
            <div className="flex justify-center flex-wrap gap-2">
              {projectCategories.map((category) => (
                  <Button
                    key={category.name}
                    variant={activeCategory === category.name ? "default" : "outline"}
                    onClick={() => {
                      setActiveCategory(category.name);
                      setCurrentPage(1);
                    }}
                    className="gap-2"
                  >
                    {category.icon && <category.icon className="h-4 w-4" />}
                    {category.name}
                  </Button>
              ))}
            </div>
            <div className="relative w-full md:max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input 
                type="text"
                placeholder="Tìm kiếm dự án..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="pl-10"
              />
            </div>
          </div>

          <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {paginatedProjects.map((project) => {
                 const projectImage = placeholderImages.find(
                    (img) => img.id === project.imageId
                  );

                 return (
                <motion.div
                  key={`${activeCategory}-${project.slug}`}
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
                              src={projectImage?.imageUrl || "https://picsum.photos/seed/project-default/800/600"}
                              alt={project.title}
                              data-ai-hint={projectImage?.imageHint}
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
           {paginatedProjects.length === 0 && (
            <div className="text-center py-16 text-muted-foreground col-span-full">
              <p>Không có dự án nào phù hợp với tìm kiếm của bạn.</p>
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-16">
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious 
                      href="#"
                      onClick={(e) => { e.preventDefault(); handlePageChange(Math.max(1, currentPage - 1)); }}
                      className={currentPage === 1 ? "pointer-events-none opacity-50" : ""}
                    />
                  </PaginationItem>
                  {[...Array(totalPages)].map((_, i) => (
                    <PaginationItem key={i}>
                      <PaginationLink 
                        href="#"
                        onClick={(e) => { e.preventDefault(); handlePageChange(i + 1); }}
                        isActive={currentPage === i + 1}
                      >
                        {i + 1}
                      </PaginationLink>
                    </PaginationItem>
                  ))}
                  <PaginationItem>
                    <PaginationNext 
                      href="#"
                      onClick={(e) => { e.preventDefault(); handlePageChange(Math.min(totalPages, currentPage + 1)); }}
                       className={currentPage === totalPages ? "pointer-events-none opacity-50" : ""}
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

    