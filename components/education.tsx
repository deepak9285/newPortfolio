import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import portfolioData from "@/data/portfolio-data"

export function Education() {
  const { education } = portfolioData

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-balance">Education</h2>
        <div className="space-y-6">
          {education.map((edu, index) => (
            <Card key={index}>
              <CardHeader>
                <div className="flex items-start gap-4">
                  <img src={edu.logo || "/placeholder.svg"} alt={edu.institution} className="w-12 h-12 rounded-lg" />
                  <div className="flex-1">
                    <CardTitle className="text-xl">{edu.degree}</CardTitle>
                    <p className="text-lg text-muted-foreground">{edu.institution}</p>
                    <p className="text-sm text-muted-foreground">{edu.duration}</p>
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
