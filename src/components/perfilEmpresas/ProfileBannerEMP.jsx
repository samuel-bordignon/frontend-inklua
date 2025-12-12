"use client"

import { User, Edit3, Upload } from "lucide-react"

export default function ProfileBannerEMP({ profile, editMode, handleImageChange }) {
  return (
    <section className="relative overflow-hidden rounded-lg border border-purple-200 mb-6 bg-white">
      <div
        className="relative h-48 bg-cover bg-center"
        style={{
          backgroundImage: profile.banner
            ? `url(${profile.banner})`
            : "linear-gradient(135deg, #574cd5 0%, #4c42c7 100%)",
        }}
      >
        {editMode && (
          <div className="absolute top-4 right-4">
            <label
              htmlFor="banner-upload"
              className="flex items-center gap-2 bg-roxo-principal-600 hover:bg-white/30 text-white px-3 py-1 rounded-md cursor-pointer"
            >
              <Upload className="h-4 w-4" />
              Banner
            </label>

            <input
              type="file"
              id="banner-upload"
              accept="image/*"
              onChange={(e) => handleImageChange(e, "banner")}
              className="hidden"
            />
          </div>
        )}

        {/* Overlay gradiente */}
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/50 to-transparent" />

        {/* Avatar e nome */}
        <div className="absolute bottom-4 left-6 flex items-end space-x-4">
          <div className="relative">
            <div
              className="w-24 h-24 rounded-full border-4 border-white bg-cover bg-center shadow-lg"
              style={{
                backgroundImage: profile.imagem ? `url(${profile.imagem})` : "none",
                backgroundColor: profile.imagem ? "white" : "#e5e7eb",
              }}
            >
              {!profile.imagem && (
                <div className="w-full h-full flex items-center justify-center">
                  <User className="h-8 w-8 text-gray-500" />
                </div>
              )}
            </div>
            {editMode && (
              <label
                htmlFor="imagem-upload"
                className="absolute bottom-0 right-0 bg-roxo-principal-600 p-2 rounded-full cursor-pointer shadow-lg hover:bg-roxo-principal-500"
              >
                <Edit3 className="w-3 h-3 text-white" />
              </label>
            )}
            <input
              type="file"
              id="imagem-upload"
              accept="image/*"
              onChange={(e) => handleImageChange(e, "imagem")}
              className="hidden"
            />
          </div>
          <div className="text-white">
            <h2 className="text-2xl font-bold">{profile.nome || "Nome do usuário"}</h2>
            <p className="text-white/80">Perfil de empresa</p>
          </div>
        </div>
      </div>
    </section>
  )
}
