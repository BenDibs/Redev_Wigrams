import { Building2, Construction, Truck, Users, Settings } from "lucide-react";
import { Card } from "./ui/card";

interface LandingPageProps {
  onNavigate: (page: string) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  const tiles = [
    {
      id: "pavement",
      title: "Pavement Management System",
      description: "Comprehensive pavement condition assessment, maintenance planning, and asset management",
      icon: Building2,
      gradient: "from-green-500 to-emerald-600",
      available: true,
    },
    {
      id: "bridge",
      title: "Bridge Management System",
      description: "Bridge inspection, structural assessment, and maintenance prioritization",
      icon: Construction,
      gradient: "from-blue-500 to-cyan-600",
      available: true,
    },
    {
      id: "axleload",
      title: "Axle Load Management System",
      description: "Weight enforcement, vehicle monitoring, and pavement protection",
      icon: Truck,
      gradient: "from-orange-500 to-amber-600",
      available: false,
    },
  ];

  const handleTileClick = (id: string) => {
    if (id === "pavement") {
      onNavigate("home-form");
    } else if (id === "bridge") {
      onNavigate("bridge-system");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 flex items-center justify-center p-8">
      <div className="max-w-7xl w-full">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Building2 className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            Web Integrated Road Asset Management System
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Integrated solutions for comprehensive infrastructure asset management and decision support
          </p>
        </div>

        {/* Tiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tiles.map((tile) => {
            const Icon = tile.icon;
            return (
              <Card
                key={tile.id}
                onClick={() => tile.available && handleTileClick(tile.id)}
                className={`
                  relative overflow-hidden transition-all duration-300 border-2 group
                  ${
                    tile.available
                      ? "cursor-pointer hover:scale-105 hover:shadow-2xl border-transparent"
                      : "cursor-not-allowed opacity-60 border-slate-200"
                  }
                `}
              >
                {/* Image Background (for pavement tile) */}
                {tile.image && (
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={tile.image}
                      alt={tile.title}
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-white/30 to-transparent" />
                  </div>
                )}

                {/* Gradient Background (for non-image tiles) */}
                {!tile.image && (
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${tile.gradient} opacity-0 transition-opacity duration-300`}
                  />
                )}

                {/* Content */}
                <div className="relative p-8">
                  {/* Icon - only show for non-image tiles */}
                  {!tile.image && (
                    <div
                      className={`w-16 h-16 bg-gradient-to-br ${tile.gradient} rounded-xl flex items-center justify-center mb-6 shadow-lg`}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                  )}

                  {/* Title */}
                  <h2 className="text-2xl font-bold mb-3 text-slate-800">
                    {tile.title}
                  </h2>

                  {/* Description */}
                  <p className="text-slate-600 mb-6 leading-relaxed">
                    {tile.description}
                  </p>

                  {/* Status Badge */}
                  <div className="flex items-center gap-2">
                    {tile.available ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium bg-blue-100 text-blue-700">
                        <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                        Available
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium bg-slate-100 text-slate-600">
                        <span className="w-2 h-2 bg-slate-400 rounded-full" />
                        Coming Soon
                      </span>
                    )}
                  </div>

                  {/* Hover Arrow */}
                  {tile.available && (
                    <div className="absolute bottom-8 right-8 opacity-0 transform translate-x-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg">
                        <svg
                          className="w-5 h-5 text-blue-600"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 7l5 5m0 0l-5 5m5-5H6"
                          />
                        </svg>
                      </div>
                    </div>
                  )}
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/20 to-transparent rounded-bl-full" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-white/20 to-transparent rounded-tr-full" />
              </Card>
            );
          })}
        </div>

        {/* Small User Management Tile */}
        <div className="mt-8 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Card
              onClick={() => onNavigate("user-management")}
              className="relative overflow-hidden transition-all duration-300 border-2 group cursor-pointer hover:scale-105 hover:shadow-xl border-transparent"
            >
              <div className="relative p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-800">User Management</h3>
                    <p className="text-sm text-slate-600">Manage user roles and permissions</p>
                  </div>
                  <div className="opacity-0 transform translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                    <svg
                      className="w-5 h-5 text-purple-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </Card>

            <Card
              onClick={() => onNavigate("system-setup")}
              className="relative overflow-hidden transition-all duration-300 border-2 group cursor-pointer hover:scale-105 hover:shadow-xl border-transparent"
            >
              <div className="relative p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
                    <Settings className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-800">System Setup</h3>
                    <p className="text-sm text-slate-600">Configure system parameters and settings</p>
                  </div>
                  <div className="opacity-0 transform translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                    <svg
                      className="w-5 h-5 text-blue-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-16">
          <p className="text-sm text-slate-500">
            © 2026 Web Integrated Road Asset Management System. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
