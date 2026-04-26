// Mount the design canvas — runs last so window.* globals are registered first
const { DesignCanvas, DCSection, DCArtboard } = window;

function App() {
  return (
    <DesignCanvas title="JapTrack · Sunrise Utility v2" subtitle="Direction B — deepened. Foundations · components · app patterns · screens · usage.">
      <DCSection id="intro" title="00 · Intro">
        <DCArtboard id="cover" label="Cover" width={960} height={620}><window.Cover /></DCArtboard>
        <DCArtboard id="principles" label="Six principles" width={760} height={620}><window.Principles /></DCArtboard>
      </DCSection>

      <DCSection id="foundations" title="01 · Foundations">
        <DCArtboard id="color" label="Color" width={1100} height={720}><window.ColorTokens /></DCArtboard>
        <DCArtboard id="type" label="Typography" width={1100} height={720}><window.Typography /></DCArtboard>
        <DCArtboard id="space" label="Space · Radius · Elevation" width={1100} height={520}><window.SpaceRadiusElevation /></DCArtboard>
        <DCArtboard id="motion" label="Motion" width={1100} height={620}><window.MotionTokens /></DCArtboard>
        <DCArtboard id="icons" label="Iconography" width={1100} height={580}><window.Iconography /></DCArtboard>
      </DCSection>

      <DCSection id="components" title="02 · Components">
        <DCArtboard id="buttons" label="Buttons" width={1100} height={680}><window.Buttons /></DCArtboard>
        <DCArtboard id="star-button" label="Star button" width={1100} height={520}><window.StarButtonSpec /></DCArtboard>
        <DCArtboard id="inputs" label="Inputs & selectors" width={1100} height={720}><window.Inputs /></DCArtboard>
        <DCArtboard id="chips" label="Chips & toggles" width={1100} height={720}><window.ChipsToggles /></DCArtboard>
        <DCArtboard id="feedback" label="Feedback" width={1100} height={680}><window.Feedback /></DCArtboard>
        <DCArtboard id="states" label="Empty · loading · error" width={1100} height={580}><window.States /></DCArtboard>
      </DCSection>

      <DCSection id="app" title="03 · App components">
        <DCArtboard id="flight-card" label="Flight card" width={1100} height={680}><window.FlightCardSpec /></DCArtboard>
        <DCArtboard id="compare" label="Comparison panel" width={1100} height={620}><window.ComparePanel /></DCArtboard>
        <DCArtboard id="chart" label="Price chart" width={1100} height={580}><window.PriceChart /></DCArtboard>
        <DCArtboard id="alert-watch" label="Alert · watchlist" width={1100} height={620}><window.AlertWatchlist /></DCArtboard>
        <DCArtboard id="favorites" label="Favorite row" width={1100} height={520}><window.FavoriteRowSpec /></DCArtboard>
        <DCArtboard id="offers-row" label="Offer row & filter" width={1100} height={760}><window.OffersSpec /></DCArtboard>
        <DCArtboard id="nav" label="Navigation" width={1100} height={420}><window.NavSpec /></DCArtboard>
      </DCSection>

      <DCSection id="screens" title="04 · Sample screens">
        <DCArtboard id="onboarding" label="Onboarding" width={420} height={860}><window.ScreenOnboarding /></DCArtboard>
        <DCArtboard id="login" label="Login · default + error" width={780} height={860}><window.ScreenLogin /></DCArtboard>
        <DCArtboard id="search" label="Search" width={420} height={860}><window.ScreenSearch /></DCArtboard>
        <DCArtboard id="results" label="Results" width={420} height={860}><window.ScreenResults /></DCArtboard>
        <DCArtboard id="filters" label="Filters" width={420} height={860}><window.ScreenFilters /></DCArtboard>
        <DCArtboard id="detail" label="Flight detail" width={420} height={860}><window.ScreenDetail /></DCArtboard>
        <DCArtboard id="watching" label="Watching" width={420} height={860}><window.ScreenWatching /></DCArtboard>
        <DCArtboard id="alert-fired" label="Alert fired" width={420} height={860}><window.ScreenAlertFired /></DCArtboard>
        <DCArtboard id="offers" label="Offers" width={420} height={860}><window.ScreenOffers /></DCArtboard>
        <DCArtboard id="settings" label="Settings" width={420} height={860}><window.ScreenSettings /></DCArtboard>
        <DCArtboard id="empty" label="Empty state" width={420} height={860}><window.ScreenEmpty /></DCArtboard>
      </DCSection>

      <DCSection id="usage" title="05 · Usage">
        <DCArtboard id="dodont" label="Do · don't" width={1300} height={720}><window.UsageDoDont /></DCArtboard>
      </DCSection>
    </DesignCanvas>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
