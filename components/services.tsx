'use client'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import portfolioData from "@/data/portfolio-data";

export function Services() {
  const { services } = portfolioData;

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-balance">
          Services
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-12 max-w-2xl mx-auto text-pretty">
          I offer comprehensive development services to bring your ideas to life
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="text-4xl mb-4">{service.icon}</div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6 text-pretty">
                  {service.description}
                </p>
                <Button className="w-full" asChild>
                  <a href="#contact">Let's Work Together</a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
       <div className="flex justify-center  hover:cursor-pointer">
          <Button onClick={()=>window.open("https://www.vivax.in/","_blank")} className="mx-auto m-3.5 hover:cursor-pointer  items-center justify-center">Click here to View our all Services</Button>
        </div>
      </div>
       
    </section>
    
  );
}
