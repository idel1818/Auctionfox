"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  User,
  Bell,
  CreditCard,
  Mail,
  Shield,
} from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="p-4 lg:p-6 max-w-[800px] mx-auto">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold">Settings</h1>
        <p className="text-sm text-fox-text-secondary mt-1">
          Manage your account and preferences
        </p>
      </div>

      <div className="space-y-6">
        {/* Profile */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm">
              <User className="h-4 w-4 text-fox-amber" />
              Profile
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-fox-text-muted">
                  Full Name
                </label>
                <Input placeholder="John Doe" className="mt-1" />
              </div>
              <div>
                <label className="text-xs text-fox-text-muted">Email</label>
                <Input
                  type="email"
                  placeholder="john@example.com"
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-xs text-fox-text-muted">
                  Phone (for SMS)
                </label>
                <Input
                  type="tel"
                  placeholder="+44 7700 900000"
                  className="mt-1"
                />
              </div>
            </div>
            <Button size="sm">Save Profile</Button>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm">
              <Bell className="h-4 w-4 text-fox-amber" />
              Notification Preferences
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { label: "Email notifications", desc: "Receive alerts via email" },
                { label: "SMS alerts", desc: "Critical alerts via SMS (Pro+)" },
                { label: "Browser push", desc: "Desktop push notifications" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between py-2"
                >
                  <div>
                    <p className="text-sm text-fox-text-primary">
                      {item.label}
                    </p>
                    <p className="text-xs text-fox-text-muted">{item.desc}</p>
                  </div>
                  <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-fox-amber transition-colors">
                    <span className="inline-block h-4 w-4 transform rounded-full bg-white translate-x-6" />
                  </button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Billing */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm">
              <CreditCard className="h-4 w-4 text-fox-amber" />
              Subscription & Billing
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between p-4 rounded-lg bg-fox-bg-secondary border border-fox-border">
              <div>
                <p className="font-display font-semibold text-fox-amber">
                  Starter Plan
                </p>
                <p className="text-xs text-fox-text-muted">
                  £49/mo · 20 latest lots · 3 alerts
                </p>
              </div>
              <Button size="sm" variant="outline">
                Upgrade
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Connected Email */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm">
              <Mail className="h-4 w-4 text-fox-amber" />
              Connected Email
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-fox-text-secondary mb-3">
              Connect your email for outreach sending
            </p>
            <Button variant="secondary" size="sm">
              Connect Gmail
            </Button>
          </CardContent>
        </Card>

        {/* Saved Solicitors */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm">
              <Shield className="h-4 w-4 text-fox-amber" />
              Saved Solicitors
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex gap-3">
              <Input placeholder="Solicitor name" className="flex-1" />
              <Input placeholder="Email" className="flex-1" />
              <Button variant="secondary" size="sm">
                Add
              </Button>
            </div>
            <p className="text-xs text-fox-text-muted">
              Saved solicitors are used in outreach templates
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
