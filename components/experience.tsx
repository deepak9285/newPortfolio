import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import portfolioData from "@/data/portfolio-data"

export function Experience() {
  const { experience } = portfolioData

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-balance">Experience</h2>
        <div className="space-y-6">
          {experience.map((exp, index) => (
            <Card key={index}>
              <CardHeader>
                <div className="flex items-start gap-4">
                  <img src={exp.companyLogo || "/placeholder.svg"} alt={exp.company} className="w-12 h-12 rounded-lg" />
                  <div className="flex-1">
                    <CardTitle className="text-xl">{exp.role}</CardTitle>
                    <p className="text-lg text-muted-foreground">{exp.company}</p>
                    <p className="text-sm text-muted-foreground">{exp.duration}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-pretty">{exp.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
