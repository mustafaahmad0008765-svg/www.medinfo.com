import React from 'react';
import { DrugInfo } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Pill, Info, AlertTriangle, FlaskConical, Activity, ClipboardList } from 'lucide-react';
import { motion } from 'motion/react';

interface DrugDetailsProps {
  drug: DrugInfo;
}

export const DrugDetails: React.FC<DrugDetailsProps> = ({ drug }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <Card className="overflow-hidden border-none shadow-xl">
        <div className="relative h-64 w-full overflow-hidden bg-muted">
          <img 
            src={drug.imageUrl} 
            alt={drug.name} 
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <Badge className="mb-2 bg-primary/90 text-white backdrop-blur-md">Medicine Information</Badge>
            <h2 className="text-3xl font-bold text-white">{drug.name}</h2>
          </div>
        </div>

        <CardContent className="grid gap-8 p-8 md:grid-cols-2">
          <div className="space-y-6">
            <section>
              <div className="mb-3 flex items-center gap-2 text-primary">
                <FlaskConical className="h-5 w-5" />
                <h3 className="font-semibold uppercase tracking-wider text-xs">Medical Formula</h3>
              </div>
              <p className="text-lg font-mono font-medium leading-relaxed text-primary">
                {drug.medicalFormula}
              </p>
            </section>

            <Separator />

            <section>
              <div className="mb-3 flex items-center gap-2 text-primary">
                <Pill className="h-5 w-5" />
                <h3 className="font-semibold uppercase tracking-wider text-xs">Original Formula</h3>
              </div>
              <p className="text-lg font-medium leading-relaxed text-foreground/90">
                {drug.originalFormula}
              </p>
            </section>

            <Separator />

            <section>
              <div className="mb-3 flex items-center gap-2 text-primary">
                <Info className="h-5 w-5" />
                <h3 className="font-semibold uppercase tracking-wider text-xs">General Information</h3>
              </div>
              <p className="leading-relaxed text-muted-foreground">
                {drug.information}
              </p>
            </section>

            <section>
              <div className="mb-3 flex items-center gap-2 text-primary">
                <Activity className="h-5 w-5" />
                <h3 className="font-semibold uppercase tracking-wider text-xs">Usage</h3>
              </div>
              <p className="leading-relaxed text-muted-foreground">
                {drug.usage}
              </p>
            </section>
          </div>

          <div className="space-y-6">
            <section className="rounded-xl bg-destructive/5 p-6 border border-destructive/10">
              <div className="mb-4 flex items-center gap-2 text-destructive">
                <AlertTriangle className="h-5 w-5" />
                <h3 className="font-semibold uppercase tracking-wider text-xs">Side Effects</h3>
              </div>
              <ul className="grid grid-cols-1 gap-2">
                {drug.sideEffects.map((effect, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-destructive/80">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-destructive/40" />
                    {effect}
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-xl bg-primary/5 p-6 border border-primary/10">
              <div className="mb-4 flex items-center gap-2 text-primary">
                <ClipboardList className="h-5 w-5" />
                <h3 className="font-semibold uppercase tracking-wider text-xs">Precautions & Dosage</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <h4 className="text-xs font-bold text-primary/70 uppercase mb-1">Precautions</h4>
                  <p className="text-sm text-muted-foreground">{drug.precautions}</p>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-primary/70 uppercase mb-1">Suggested Dosage</h4>
                  <p className="text-sm font-medium text-foreground">{drug.suggestedDosage}</p>
                </div>
              </div>
            </section>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
