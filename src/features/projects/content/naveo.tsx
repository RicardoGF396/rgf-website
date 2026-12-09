import { VideoContainer } from "@/components/video-container/video-container";

import type { TreeNode } from "../components/blocks";
import { Code, Lead, Media, Placeholder, Section, Stats, Text, Tree } from "../components/blocks";

// The driver app, as it is in the repository. One screen owns the trip; the
// services under it each own one job.
const TRIP: TreeNode[] = [
  {
    name: "lib",
    children: [
      { name: "main.dart" },
      { name: "models/trip_model.dart", note: "immutable, and tolerant of missing fields" },
      {
        name: "features/auth",
        children: [{ name: "login_screen.dart", note: "fleet code and PIN" }],
      },
      {
        name: "features/trips",
        children: [{ name: "main_trips_screen.dart", note: "paginated, filtered, live" }],
      },
      {
        name: "features/navigation",
        children: [
          { name: "trip_map_screen.dart" },
          { name: "trip_map_controller.dart", note: "the screen’s single source of truth" },
          {
            name: "services",
            note: "one job each",
            children: [
              { name: "trip_route_service.dart", note: "the route, with live traffic" },
              { name: "gps_service.dart", note: "hands the trip to Google Maps or Waze" },
              { name: "trip_evidence_service.dart", note: "photo → storage" },
              { name: "trip_order_service.dart", note: "the state machine" },
            ],
          },
          {
            name: "widgets",
            children: [
              { name: "trip_draggable_sheet.dart" },
              { name: "trip_gps_selector.dart", note: "which map to open" },
              { name: "trip_photo_selector.dart" },
              { name: "trip_finish_modal.dart" },
              { name: "trip_cancel_dialog.dart" },
            ],
          },
        ],
      },
      {
        name: "widgets",
        children: [
          { name: "slide_to_finish_button.dart", note: "you slide to deliver, never tap" },
          { name: "trip_filter_chips.dart" },
          { name: "trip_card.dart" },
          { name: "custom_search_bar.dart" },
        ],
      },
    ],
  },
];

// Three people look at Naveo, and each one sees a different product.
const AUDIENCES = [
  {
    title: "The operator",
    where: "Web platform",
    note: "Creates the orders, assigns the driver, watches the fleet on a map and reads the numbers at the end of the week.",
  },
  {
    title: "The driver",
    where: "Naveo Driver, Android and iOS",
    note: "Sees today’s trips, navigates to the address, photographs the delivery and moves the trip forward one state at a time.",
  },
  {
    title: "Whoever is waiting",
    where: "A public link, no account",
    note: "Follows the package on a timeline that fills in as the driver advances, the way a parcel service shows it.",
  },
];

// The states a trip moves through. The driver only ever sees the next one.
const FLOW = ["Pending", "Collecting", "In transit", "Delivered"];

function Audiences() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {AUDIENCES.map((audience) => (
        <div key={audience.title} className="flex flex-col gap-2 rounded-xl bg-page p-4">
          <p className="text-sm font-semibold text-zinc-800">{audience.title}</p>
          <p className="text-xs font-medium text-zinc-500">{audience.where}</p>
          <p className="text-xs leading-5 text-zinc-500">{audience.note}</p>
        </div>
      ))}
    </div>
  );
}

function Flow() {
  return (
    <ol className="flex flex-wrap items-center gap-2">
      {FLOW.map((state, index) => (
        <li key={state} className="flex items-center gap-2">
          {index > 0 && <span className="text-zinc-400">→</span>}
          <span className="rounded-lg bg-page px-2.5 py-1 text-xs font-medium text-zinc-700">
            {state}
          </span>
        </li>
      ))}
    </ol>
  );
}

export function Naveo() {
  return (
    <>
      <Lead>
        Last-mile delivery in Mexico still runs on WhatsApp groups and screenshots. Naveo is my
        attempt at the alternative for a small fleet: a command center on the web, an app for the
        driver, and a link for whoever is waiting at the other end.
      </Lead>

      {/* Solo el escritorio, no los dos lado a lado. El correo de la cuenta
          asomaba en el borde izquierdo y va desenfocado. */}
      <VideoContainer
        src="/videos/naveo-dashboard.mp4"
        className="aspect-1440/788"
        disclaimer="The command center: the day's operating summary, and the historical analysis underneath it."
      />

      <Section title="Three audiences, one database">
        <Text>
          The product is really three surfaces over the same Postgres instance. Nothing
          synchronizes, nothing is copied: when the driver taps a button, the operator’s map and the
          customer’s tracking page are already looking at the row that changed.
        </Text>
        <Media caption="One database, three ways in." className="p-3 sm:p-4">
          <Audiences />
        </Media>
      </Section>

      <Section title="How a driver signs in">
        <Text>
          Drivers do not have corporate email, and asking for one would have ended the pilot on day
          one. So they sign in the way the fleet already talks: a fleet code — NAV-36BC — and an
          eight-character PIN the operator hands them.
        </Text>
        <Text>
          Underneath it is still a real session. The code and the PIN resolve, on the server, to the
          synthetic account that was created for that driver, and from there it is an ordinary sign
          in with a token that expires. The PIN never decides what the app is allowed to read; Row
          Level Security does, so a driver who guessed another fleet’s code would still see an empty
          list.
        </Text>
        {/* AGREGAR CONTENIDO: pega el cuerpo real de la Edge Function o del RPC
            get_driver_email (sin claves). */}
        <Code caption="Resolving the fleet code on the server, never in the app.">
          {"-- AGREGAR CONTENIDO: get_driver_email"}
        </Code>
        {/* Cortado antes de que empiece el PIN: iOS enseña un instante cada
            carácter tecleado, así que los ocho se podían leer cuadro a cuadro. */}
        <div className="mx-auto w-full max-w-xs">
          <VideoContainer
            src="/videos/naveo-driver-login.mp4"
            className="aspect-650/1080"
            disclaimer="Signing in on the driver's phone. The PIN entry is cut out: iOS flashes each character as it is typed."
          />
        </div>
      </Section>

      <Section title="The trip, one state at a time">
        <Text>
          A trip is a small state machine, and the app only ever offers the next step. There is no
          screen where a driver can mark something delivered that was never picked up, which means
          the history is trustworthy enough to show a customer.
        </Text>
        <Media caption="Every write also lands in the trip’s history, which is what the public page reads.">
          <div className="p-4 sm:p-6">
            <Flow />
          </div>
        </Media>
        <Text>
          Each stop carries the parts a delivery actually needs: the route drawn with live traffic,
          a hand-off to whichever map the driver already uses — Google Maps or Waze, their pick —
          because the map they trust beats the one I would have drawn, and photographic evidence
          compressed on the phone before it goes up. While any of that is in flight the screen blurs
          and stops taking taps, and a delivery is closed by sliding, not tapping, so nothing
          finishes by accident.
        </Text>
        {/* AGREGAR CONTENIDO: grabación de un viaje completo en la app, 20-30 s:
            abrir viaje, ver la ruta, abrir navegación, tomar la evidencia, marcar entregado. */}
        <Placeholder wide className="aspect-16/9">
          Screen recording of a whole trip: route, navigation, evidence, delivered.
        </Placeholder>
      </Section>

      <Section title="A list that keeps up">
        <Text>
          The trips list loads ten at a time, filters by state without going back to the server for
          the chips, and waits half a second before searching so it is not querying on every
          keystroke. It also holds a live channel filtered to that driver, so an order assigned from
          the office appears at the top of their list without anyone asking them to pull to refresh.
        </Text>
        {/* Empieza con la sesión ya iniciada y el correo de la cuenta va
            desenfocado: la grabación original lo llevaba legible en la barra
            lateral los 92 segundos. */}
        <VideoContainer
          src="/videos/naveo-panel.mp4"
          className="aspect-1678/984"
          disclaimer="The office side: the trips list, filtered by state and by client, and one order opened to its activity log."
        />
      </Section>

      <Section title="What the person waiting sees">
        <Text>
          The tracking page is the part I would defend hardest, because it is the only one the end
          customer ever opens. It needs no account and no app: a link with a token, a map, and a
          timeline that fills in as the driver advances. It exists so the question “where is my
          order” stops arriving by phone.
        </Text>
        <VideoContainer
          src="/videos/naveo-tracking.mp4"
          className="aspect-1440/842"
          disclaimer="The token link, copied off the order and opened in a clean browser: no account, no app, and the timeline as far as the driver has got."
        />
      </Section>

      <Section title="What it costs, and why that way">
        <Text>
          The pricing is part of the product. A fixed monthly fee covers the platform, and a few
          pesos per completed trip cover what each trip actually spends on maps and notifications —
          so a quiet month costs the fleet almost nothing and a busy one pays for itself.
        </Text>
        <Stats
          items={[
            { value: "$1,800", label: "MXN per month, flat" },
            { value: "$1–3", label: "MXN per completed trip" },
            { value: "15 days", label: "pilot, five units, with credit" },
          ]}
        />
        <Text>
          There is no self-serve signup. A fleet books a demo over WhatsApp, because at this size
          the decision is made in a conversation and the pilot needs someone to set up the branches
          and the first drivers.
        </Text>
        <VideoContainer
          src="/videos/naveo-landing.mp4"
          className="aspect-1678/984"
          disclaimer="The page a fleet lands on: what it does, what it costs, and a demo button where a signup form would be."
        />
      </Section>

      <Section title="How it is built">
        <Text>
          The platform is Next.js 16 with the App Router, React 19 and TypeScript, on Vercel. The
          back end is Supabase: Postgres with Row Level Security doing the authorization, auth, and
          Edge Functions for the few things that must not run on a phone. Maps are Mapbox on the web
          and the route service for the driver; the app itself is Flutter, one codebase for Android
          and iOS, with the trip screen built around a single controller and four services that each
          own one concern — route, navigation, evidence, state.
        </Text>
        <Tree
          items={TRIP}
          caption="The trip feature. Everything the driver does passes through here."
        />
      </Section>
    </>
  );
}
