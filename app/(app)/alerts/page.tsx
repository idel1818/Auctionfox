"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Bell,
  Plus,
  Mail,
  MessageSquare,
  Globe,
  Trash2,
  Edit,
} from "lucide-react";

interface Alert {
  id: string;
  name: string;
  regions: string[];
  property_types: string[];
  min_price: number | null;
  max_price: number | null;
  min_yield: number | null;
  channels: string[];
  frequency: string;
  is_active: boolean;
  matches: number;
}

const mockAlerts: Alert[] = [
  {
    id: "1",
    name: "South London flats <£300k yield >6%",
    regions: ["London"],
    property_types: ["residential"],
    min_price: null,
    max_price: 300000,
    min_yield: 6,
    channels: ["email", "push"],
    frequency: "instant",
    is_active: true,
    matches: 8,
  },
  {
    id: "2",
    name: "Yorkshire development land",
    regions: ["Yorkshire and the Humber"],
    property_types: ["land"],
    min_price: null,
    max_price: null,
    min_yield: null,
    channels: ["email"],
    frequency: "daily",
    is_active: true,
    matches: 3,
  },
  {
    id: "3",
    name: "Commercial units North West",
    regions: ["North West"],
    property_types: ["commercial"],
    min_price: 50000,
    max_price: 200000,
    min_yield: null,
    channels: ["email", "sms", "push"],
    frequency: "instant",
    is_active: false,
    matches: 0,
  },
];

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);

  const toggleAlert = (id: string) => {
    setAlerts((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, is_active: !a.is_active } : a
      )
    );
  };

  const deleteAlert = (id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <div className="p-4 lg:p-6 max-w-[900px] mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold">Alert Manager</h1>
          <p className="text-sm text-fox-text-secondary mt-1">
            Get notified when lots match your criteria
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          New Alert
        </Button>
      </div>

      <div className="space-y-4">
        {alerts.map((alert) => (
          <Card
            key={alert.id}
            className={alert.is_active ? "" : "opacity-60"}
          >
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <Bell
                      className={`h-4 w-4 ${alert.is_active ? "text-fox-amber" : "text-fox-text-muted"}`}
                    />
                    <h3 className="font-display font-semibold text-sm">
                      {alert.name}
                    </h3>
                    {alert.matches > 0 && (
                      <Badge variant="default" className="text-[10px]">
                        {alert.matches} matches
                      </Badge>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {alert.regions.map((r) => (
                      <Badge key={r} variant="secondary" className="text-[10px]">
                        {r}
                      </Badge>
                    ))}
                    {alert.property_types.map((t) => (
                      <Badge key={t} variant="secondary" className="text-[10px]">
                        {t}
                      </Badge>
                    ))}
                    {alert.max_price && (
                      <Badge variant="secondary" className="text-[10px]">
                        &lt; £{(alert.max_price / 1000).toFixed(0)}k
                      </Badge>
                    )}
                    {alert.min_yield && (
                      <Badge variant="secondary" className="text-[10px]">
                        &gt; {alert.min_yield}% yield
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center gap-3 mt-3 text-[10px] text-fox-text-muted">
                    <span className="flex items-center gap-1">
                      {alert.channels.includes("email") && <Mail className="h-3 w-3" />}
                      {alert.channels.includes("sms") && <MessageSquare className="h-3 w-3" />}
                      {alert.channels.includes("push") && <Globe className="h-3 w-3" />}
                    </span>
                    <span className="capitalize">{alert.frequency}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleAlert(alert.id)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      alert.is_active ? "bg-fox-amber" : "bg-fox-border"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        alert.is_active ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                  <button className="p-1.5 rounded-lg text-fox-text-muted hover:text-fox-text-secondary hover:bg-fox-bg-secondary transition-colors">
                    <Edit className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => deleteAlert(alert.id)}
                    className="p-1.5 rounded-lg text-fox-text-muted hover:text-fox-red hover:bg-fox-red/10 transition-colors"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {alerts.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <Bell className="h-12 w-12 text-fox-text-muted mb-4" />
            <p className="font-display text-lg text-fox-text-secondary">
              No alerts set up yet
            </p>
            <p className="text-sm text-fox-text-muted mt-1">
              Create an alert to get notified about new lots
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
