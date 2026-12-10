/* Generated from the Premise Hub ecosystem catalogue
 * (Open-source Brightway ecosystem, v2.2, verified 2026-09-24):
 * https://premisedash-6f5a0259c487.herokuapp.com/ecosystem/
 * Tools already drawn on the diagram keep their hand-written text; only layer/status are added. */
window.ECO_HUB = {
 "source": "https://premisedash-6f5a0259c487.herokuapp.com/ecosystem/",
 "relationshipTypes": {
  "data-flow": "Data flow",
  "depends-on": "Depends on",
  "extends": "Extends",
  "integrates": "Integrates with",
  "plugin": "Plugin for"
 },
 "tools": {
  "scenariolink": {
   "layer": "Cross-framework tools"
  },
  "bw2data": {
   "layer": "Brightway core"
  },
  "bw_processing": {
   "layer": "Brightway core"
  },
  "ecoinvent_interface": {
   "layer": "Brightway core"
  },
  "brightpath": {
   "layer": "Brightway extensions"
  },
  "bw2io": {
   "layer": "Brightway core"
  },
  "unfold": {
   "layer": "Cross-framework tools"
  },
  "polyviz": {
   "layer": "Cross-framework tools"
  },
  "bw2analyzer": {
   "layer": "Brightway core"
  },
  "activity_browser": {
   "layer": "Brightway extensions"
  },
  "firefly": {
   "layer": "Brightway extensions"
  },
  "futura": {
   "layer": "Cross-framework tools"
  },
  "premise": {
   "layer": "Cross-framework tools"
  },
  "ocelot": {
   "layer": "Cross-framework tools"
  },
  "wurst": {
   "layer": "Cross-framework tools"
  },
  "edges": {
   "layer": "Cross-framework tools"
  },
  "lca_algebraic": {
   "layer": "Brightway extensions"
  },
  "bw2calc": {
   "layer": "Brightway core"
  },
  "pathways": {
   "layer": "Cross-framework tools"
  },
  "bw_timex": {
   "layer": "Brightway extensions"
  },
  "bw2regional": {
   "layer": "Brightway extensions"
  },
  "bw_temporalis": {
   "layer": "Brightway extensions"
  },
  "bw_interface_schemas": {
   "label": "bw_interface_schemas",
   "category": "inout",
   "categoryLabel": "IN/OUT",
   "tooltip": "Defines shared schemas for transferring Brightway data.",
   "description": "Provides typed interface contracts that let independent tools exchange Brightway-compatible data without sharing internal implementations.",
   "github": "https://github.com/brightway-lca/bw_interface_schemas",
   "docs": null,
   "layer": "Brightway core"
  },
  "matrix_utils": {
   "label": "matrix_utils",
   "category": "database",
   "categoryLabel": "DATABASE",
   "tooltip": "Builds and iterates matrices from datapackages.",
   "description": "Shared matrix-building infrastructure for mapped indices, stochastic data, and scenario-aware array iteration.",
   "github": "https://github.com/brightway-lca/matrix_utils",
   "docs": "https://docs.brightway.dev/projects/matrix-utils/en/latest/",
   "layer": "Brightway core"
  },
  "stats_arrays": {
   "label": "stats_arrays",
   "category": "database",
   "categoryLabel": "DATABASE",
   "tooltip": "Defines and samples uncertain parameters in NumPy arrays.",
   "description": "Supplies the common uncertainty type system and sampling machinery used throughout the Brightway calculation stack.",
   "github": "https://github.com/brightway-lca/stats_arrays",
   "docs": "https://stats-arrays.readthedocs.io/",
   "layer": "Brightway core"
  },
  "bw_graph_tools": {
   "label": "bw_graph_tools",
   "category": "assessment",
   "categoryLabel": "ASSESSMENT",
   "tooltip": "Traverses supply-chain graphs and supports contribution analysis.",
   "description": "Provides graph traversal classes and utilities separated from the core matrix calculation engine.",
   "github": "https://github.com/brightway-lca/bw_graph_tools",
   "docs": "https://docs.brightway.dev/projects/bw-graph-tools/en/latest/",
   "layer": "Brightway core"
  },
  "bw2parameters": {
   "label": "bw2parameters",
   "category": "inventory",
   "categoryLabel": "INVENTORY",
   "tooltip": "Stores, validates, and evaluates parameters for Brightway models.",
   "description": "Provides formula-aware parameter groups and dependency handling for parameterized Brightway 2 inventory models.",
   "github": "https://github.com/brightway-lca/brightway2-parameters",
   "docs": null,
   "layer": "Brightway core"
  },
  "bw2ui": {
   "label": "bw2ui / bw25ui",
   "category": "ui",
   "categoryLabel": "USER INTERFACE",
   "tooltip": "Provides web and command-line interfaces for Brightway projects.",
   "description": "A lightweight user interface distributed for both Brightway 2 and Brightway 2.5 environments.",
   "github": "https://github.com/brightway-lca/brightway2-ui",
   "docs": "https://brightway2-ui.readthedocs.io/",
   "layer": "Brightway core"
  },
  "bw_simapro_csv": {
   "label": "bw_simapro_csv",
   "category": "inout",
   "categoryLabel": "IN/OUT",
   "tooltip": "Parses and cleans SimaPro CSV inventory and method exports.",
   "description": "Reads SimaPro process and method files, resolves format-specific details, and exports data structures compatible with bw2io.",
   "github": "https://github.com/brightway-lca/bw_simapro_csv",
   "docs": "https://docs.brightway.dev/projects/bw-simapro-csv/en/latest/",
   "layer": "Brightway extensions"
  },
  "pyilcd": {
   "label": "pyilcd",
   "category": "inout",
   "categoryLabel": "IN/OUT",
   "tooltip": "Converts ILCD XML data to and from Python objects.",
   "description": "Implements the ILCD data model for reading, manipulating, validating, and exporting inventory exchange data.",
   "github": "https://github.com/brightway-lca/pyilcd",
   "docs": null,
   "layer": "Brightway extensions"
  },
  "pyecospold": {
   "label": "pyecospold",
   "category": "inout",
   "categoryLabel": "IN/OUT",
   "tooltip": "Converts Ecospold XML data to and from Python objects.",
   "description": "Implements Ecospold data structures for typed parsing, manipulation, validation, and serialization outside a database importer.",
   "github": "https://github.com/brightway-lca/pyecospold",
   "docs": null,
   "layer": "Brightway extensions"
  },
  "bw_hestia_bridge": {
   "label": "bw_hestia_bridge",
   "category": "inout",
   "categoryLabel": "IN/OUT",
   "tooltip": "Imports agricultural production data from Hestia into Brightway.",
   "description": "Searches the Hestia platform, converts agricultural cycles and their supply chains, and links them into Brightway-usable inventories.",
   "github": "https://github.com/brightway-lca/bw_hestia_bridge",
   "docs": "https://docs.brightway.dev/projects/hestiabridge/",
   "layer": "Brightway extensions"
  },
  "randonneur": {
   "label": "Randonneur",
   "category": "inventory",
   "categoryLabel": "INVENTORY",
   "tooltip": "Applies reusable, data-driven transformations to datasets.",
   "description": "Defines flexible transformation recipes for migrations, correspondence mappings, and other repeatable inventory changes.",
   "github": "https://github.com/brightway-lca/randonneur",
   "docs": null,
   "layer": "Brightway extensions"
  },
  "ecoinvent_migrate": {
   "label": "ecoinvent_migrate",
   "category": "inventory",
   "categoryLabel": "INVENTORY",
   "tooltip": "Generates migration data between ecoinvent releases.",
   "description": "Produces Randonneur-compatible migration resources for reconciling identifiers and nomenclature across ecoinvent versions.",
   "github": "https://github.com/brightway-lca/ecoinvent_migrate",
   "docs": null,
   "layer": "Brightway extensions"
  },
  "multifunctional": {
   "label": "multifunctional",
   "category": "inventory",
   "categoryLabel": "INVENTORY",
   "tooltip": "Handles multifunctional activities and allocation strategies.",
   "description": "Transforms multifunctional inventory systems so that they can produce square, solvable technosphere matrices.",
   "github": "https://github.com/brightway-lca/multifunctional",
   "docs": null,
   "layer": "Brightway extensions"
  },
  "bw_aggregation": {
   "label": "bw_aggregation",
   "category": "database",
   "categoryLabel": "DATABASE",
   "tooltip": "Uses aggregated processes to accelerate calculations.",
   "description": "Builds reduced representations of background systems for faster repeated Brightway calculations.",
   "github": "https://github.com/brightway-lca/bw_aggregation",
   "docs": null,
   "layer": "Brightway extensions"
  },
  "edge_of_the_world": {
   "label": "edge-of-the-world",
   "category": "database",
   "categoryLabel": "DATABASE",
   "tooltip": "Experiments with richer exchange descriptions in Brightway.",
   "description": "An experimental backend for exchanges that cannot be represented as a simple one-to-one mapping to matrix values.",
   "github": "https://github.com/brightway-lca/edge-of-the-world",
   "docs": null,
   "layer": "Brightway extensions"
  },
  "dynamic_characterization": {
   "label": "dynamic_characterization",
   "category": "assessment",
   "categoryLabel": "ASSESSMENT",
   "tooltip": "Characterizes temporally explicit life-cycle inventories.",
   "description": "Supplies dynamic climate characterization functions for inventories produced by tools such as bw_temporalis and bw_timex.",
   "github": "https://github.com/brightway-lca/dynamic_characterization",
   "docs": null,
   "layer": "Brightway extensions"
  },
  "presamples": {
   "label": "presamples",
   "category": "assessment",
   "categoryLabel": "ASSESSMENT",
   "tooltip": "Injects pre-sampled values into matrix calculations.",
   "description": "Stores arrays of sampled values and replaces selected matrix entries during repeated or stochastic Brightway calculations.",
   "github": "https://github.com/brightway-lca/presamples",
   "docs": "https://presamples.readthedocs.io/",
   "layer": "Brightway extensions"
  },
  "brightwebapp": {
   "label": "Brightwebapp",
   "category": "webapp",
   "categoryLabel": "WebApp",
   "tooltip": "Templates Brightway-enabled applications for the browser.",
   "description": "Combines Panel and Pyodide to create interactive web applications that can run Brightway calculations in a browser.",
   "github": "https://github.com/brightway-lca/brightwebapp",
   "docs": null,
   "layer": "Brightway extensions"
  },
  "mescal": {
   "label": "mescal",
   "category": "inventory",
   "categoryLabel": "INVENTORY",
   "tooltip": "Couples energy system models with life-cycle assessment.",
   "description": "Maps life-cycle inventories to energy-system technologies and resources, regionalizes and harmonizes databases, removes double counting, and calculates impact indicators for energy system models.",
   "github": "https://github.com/matthieu-str/mescal",
   "docs": "https://mescal.readthedocs.io/en/latest/",
   "layer": "Cross-framework tools"
  },
  "shrecc": {
   "label": "SHRECC",
   "category": "inventory",
   "categoryLabel": "INVENTORY",
   "tooltip": "Builds time-resolved electricity-consumption inventories.",
   "description": "Uses historical Energy Charts data and prospective ENTSO-E TYNDP scenarios to create annual or monthly Brightway electricity databases and hourly LCIA results.",
   "github": "https://git.list.lu/shrecc_project/SHRECC",
   "docs": "https://shrecc.readthedocs.io/en/latest/",
   "layer": "Sector & sustainability models"
  },
  "regioinvent": {
   "label": "Regioinvent",
   "category": "inventory",
   "categoryLabel": "INVENTORY",
   "tooltip": "Regionalizes ecoinvent supply chains with international trade data.",
   "description": "Connects ecoinvent with BACI trade data to create national production processes, consumption markets, spatialized flows, and regionalized LCIA methods.",
   "github": "https://github.com/CIRAIG/Regioinvent",
   "docs": null,
   "layer": "Cross-framework tools"
  },
  "regiopremise": {
   "label": "Regiopremise",
   "category": "inventory",
   "categoryLabel": "INVENTORY",
   "tooltip": "Applies Regioinvent regionalization to prospective premise databases.",
   "description": "Adapts trade-based national supply chains and spatialized impact assessment to the additional inventories and IAM regions created by premise.",
   "github": "https://github.com/matthieu-str/Regiopremise",
   "docs": null,
   "layer": "Cross-framework tools"
  },
  "flodym": {
   "label": "flodym",
   "category": "inventory",
   "categoryLabel": "INVENTORY",
   "tooltip": "Builds multidimensional dynamic material-flow models.",
   "description": "A modern, typed material-flow analysis library based on ODYM concepts, with dimension-aware arrays and stock models.",
   "github": "https://github.com/pik-piam/flodym",
   "docs": "https://flodym.readthedocs.io/",
   "layer": "Cross-framework tools"
  },
  "odym": {
   "label": "ODYM",
   "category": "inventory",
   "categoryLabel": "INVENTORY",
   "tooltip": "Models dynamic material systems and stocks.",
   "description": "The Open Dynamic Material Systems Model provides an object-based framework for multidimensional material-flow analysis.",
   "github": "https://github.com/IndEcol/ODYM",
   "docs": null,
   "layer": "Cross-framework tools"
  },
  "trails": {
   "label": "TRAILS",
   "category": "assessment",
   "categoryLabel": "ASSESSMENT",
   "tooltip": "Routes and assesses deeply temporalized life-cycle systems.",
   "description": "Consumes scenario datapackages, propagates temporal exchanges through supply chains, solves year-specific systems, and aggregates impacts over time.",
   "github": "https://github.com/Laboratory-for-Energy-Systems-Analysis/trails",
   "docs": "https://trails.readthedocs.io/",
   "layer": "Cross-framework tools"
  },
  "pulpo": {
   "label": "PULPO",
   "category": "assessment",
   "categoryLabel": "ASSESSMENT",
   "tooltip": "Optimizes life-cycle production systems under constraints.",
   "description": "Combines Brightway inventory matrices with Pyomo to optimize technology and regional choices, impact objectives, uncertainty, and time-indexed decisions.",
   "github": "https://github.com/flechtenberg/pulpo",
   "docs": "https://flechtenberg.github.io/pulpo/",
   "layer": "Cross-framework tools"
  },
  "prosperdyn": {
   "label": "ProspeRdyn",
   "category": "assessment",
   "categoryLabel": "ASSESSMENT",
   "tooltip": "Models dynamic foreground transitions against prospective backgrounds.",
   "description": "Organizes time-specific foreground changes, imports premise backgrounds for each time step, calculates inventories in Brightway, and evaluates dynamic greenhouse-gas effects.",
   "github": "https://github.com/LadislausLQ/Prosperdyn",
   "docs": null,
   "layer": "Cross-framework tools"
  },
  "enbios": {
   "label": "ENBIOS",
   "category": "assessment",
   "categoryLabel": "ASSESSMENT",
   "tooltip": "Assesses environmental impacts of energy-system pathways.",
   "description": "Couples energy-system scenarios and hierarchical MuSIASEM structures with Brightway calculations, with optional premise backgrounds for prospective assessment.",
   "github": "https://github.com/LIVENlab/enbios",
   "docs": null,
   "layer": "Sector & sustainability models"
  },
  "brightway_ef4lca": {
   "label": "brightway-ef4lca",
   "category": "inout",
   "categoryLabel": "IN/OUT",
   "tooltip": "Imports ÖKOBAUDAT building-product indicators into Brightway.",
   "description": "Processes EN 15804 life-cycle modules and creates proxy-flow databases so ÖKOBAUDAT indicator results can participate in compatible Brightway assessments.",
   "github": "https://github.com/Vanessa-IREES/brightway-ef4lca",
   "docs": null,
   "layer": "Sector & sustainability models"
  },
  "openlca2bw": {
   "label": "openlca2bw",
   "category": "inout",
   "categoryLabel": "IN/OUT",
   "tooltip": "Imports openLCA databases and methods into Brightway.",
   "description": "Converts data obtained through openLCA IPC or JSON-LD archives into linked Brightway flows, processes, databases, and LCIA methods.",
   "github": "https://github.com/cyrillefrancois/openlca2bw",
   "docs": null,
   "layer": "Cross-framework tools"
  },
  "brightway_olca": {
   "label": "brightway-olca",
   "category": "inout",
   "categoryLabel": "IN/OUT",
   "tooltip": "Reads openLCA data through its IPC interface.",
   "description": "Provides lower-level access to inventory data in a running openLCA instance for conversion and use in Brightway-oriented workflows.",
   "github": "https://github.com/brightway-lca/brightway-olca",
   "docs": null,
   "layer": "Brightway extensions"
  },
  "aligned_converter": {
   "label": "ALIGNED converter",
   "category": "inout",
   "categoryLabel": "IN/OUT",
   "tooltip": "Converts tabular inventories to Brightway or SimaPro formats.",
   "description": "Reads inventories following the ALIGNED datapackage schema and produces Brightway databases, Python dictionaries, or SimaPro CSV files.",
   "github": "https://github.com/massimopizzol/aligned-converter",
   "docs": null,
   "layer": "Cross-framework tools"
  },
  "fauldier": {
   "label": "FAULDIER",
   "category": "inout",
   "categoryLabel": "IN/OUT",
   "tooltip": "Turns heterogeneous spreadsheets into Brightway inventories.",
   "description": "Combines deterministic mappings with optional language-model assistance to normalize inventory tables, map units and flows, and create Brightway-compatible data.",
   "github": "https://github.com/ljlazar/fauldier",
   "docs": null,
   "layer": "Cross-framework tools"
  },
  "pylcaio": {
   "label": "pyLCAIO",
   "category": "inventory",
   "categoryLabel": "INVENTORY",
   "tooltip": "Builds hybrid LCA databases from ecoinvent and EXIOBASE.",
   "description": "Hybridizes process inventories with multiregional input-output data, filling economy-wide service and supply-chain coverage for use inside Brightway.",
   "github": "https://github.com/MaximeAgez/pylcaio",
   "docs": null,
   "layer": "Cross-framework tools"
  },
  "simodin": {
   "label": "SiModIn",
   "category": "inventory",
   "categoryLabel": "INVENTORY",
   "tooltip": "Connects process simulation outputs to Brightway inventories.",
   "description": "Translates simulation-model results into parameterized life-cycle datasets, calculates impacts, and exports reusable Brightway databases.",
   "github": "https://github.com/HaSchneider/SiModIn",
   "docs": null,
   "layer": "Cross-framework tools"
  },
  "pandarus": {
   "label": "Pandarus",
   "category": "assessment",
   "categoryLabel": "ASSESSMENT",
   "tooltip": "Precomputes GIS intersections for regionalized LCA.",
   "description": "Overlays vector and raster geometries, calculates spatial intersections and statistics, and prepares data used by Brightway regionalization workflows.",
   "github": "https://github.com/cmutel/pandarus",
   "docs": "https://pandarus.readthedocs.io/",
   "layer": "Brightway extensions"
  },
  "moca": {
   "label": "MOCA",
   "category": "assessment",
   "categoryLabel": "ASSESSMENT",
   "tooltip": "Runs parallel Monte Carlo uncertainty analysis in Brightway.",
   "description": "Provides efficient, reproducible uncertainty propagation around Brightway calculations, including parallel execution and structured result handling.",
   "github": "https://github.com/DLR-MO/moca_uncertainty_lca",
   "docs": "https://dlr-mo.github.io/moca_uncertainty_lca/",
   "layer": "Brightway extensions"
  },
  "optimex": {
   "label": "Optimex",
   "category": "assessment",
   "categoryLabel": "ASSESSMENT",
   "tooltip": "Optimizes time-explicit life-cycle systems.",
   "description": "Couples temporalized Brightway product systems with Pyomo to optimize technologies and decisions while accounting for evolving backgrounds and dynamic characterization.",
   "github": "https://github.com/RWTH-LTT/optimex",
   "docs": "https://optimex.readthedocs.io/",
   "layer": "Cross-framework tools"
  },
  "pbaesa": {
   "label": "pbaesa",
   "category": "assessment",
   "categoryLabel": "ASSESSMENT",
   "tooltip": "Evaluates absolute sustainability against planetary boundaries.",
   "description": "Derives planetary-boundary-based thresholds with multiregional input-output data, registers corresponding Brightway methods, and compares life-cycle impacts with safe operating spaces.",
   "github": "https://github.com/RWTH-LTT/pbaesa",
   "docs": null,
   "layer": "Cross-framework tools"
  },
  "iwp_reborn": {
   "label": "IWP Reborn",
   "category": "assessment",
   "categoryLabel": "ASSESSMENT",
   "tooltip": "Generates IMPACT World+ methods for multiple LCA platforms.",
   "description": "Reconstructs IMPACT World+ characterization resources from open inputs and exports packages for Brightway alongside openLCA, SimaPro, and EXIOBASE formats.",
   "github": "https://github.com/CIRAIG/IWP_Reborn",
   "docs": "https://zenodo.org/records/14041258",
   "layer": "Cross-framework tools"
  },
  "premise_gwp": {
   "label": "premise_gwp",
   "category": "assessment",
   "categoryLabel": "ASSESSMENT",
   "tooltip": "Adds premise-ready IPCC climate methods to Brightway.",
   "description": "Registers IPCC 2013 and 2021 global-warming methods, including hydrogen and explicit biogenic carbon uptake and release flows used in prospective inventories.",
   "github": "https://github.com/polca/premise_gwp",
   "docs": null,
   "layer": "Cross-framework tools"
  },
  "lcpy": {
   "label": "LcPy",
   "category": "assessment",
   "categoryLabel": "ASSESSMENT",
   "tooltip": "Models parametric and dynamic LCA and life-cycle costs.",
   "description": "Supports time-dependent scenarios, uncertainty, cost modelling, and parameter sweeps while deriving unit impacts from Brightway projects and databases.",
   "github": "https://github.com/spirdgk/lcpy",
   "docs": null,
   "layer": "Cross-framework tools"
  },
  "relics": {
   "label": "RELICS",
   "category": "assessment",
   "categoryLabel": "ASSESSMENT",
   "tooltip": "Adds metal resource-extraction indicators to Brightway.",
   "description": "Provides additional characterization methods for quantifying metal resource extraction and depletion in Brightway assessments.",
   "github": "https://github.com/Laboratory-for-Energy-Systems-Analysis/relics",
   "docs": null,
   "layer": "Cross-framework tools"
  },
  "bw_matchbox": {
   "label": "bw_matchbox",
   "category": "ui",
   "categoryLabel": "USER INTERFACE",
   "tooltip": "Matches activities across Brightway databases in a web app.",
   "description": "Supports source-to-target matching, proxy allocation, mapping review, and database flattening for Brightway 2.5 inventory integration.",
   "github": "https://github.com/cauldron/bw_matchbox",
   "docs": null,
   "layer": "Brightway extensions"
  },
  "lcopt": {
   "label": "lcopt",
   "category": "ui",
   "categoryLabel": "USER INTERFACE",
   "tooltip": "Built parameterized foreground models in a browser interface.",
   "description": "A historical Brightway-based foreground modelling application with parameter editing, scenario analysis, disclosure export, and an interactive supply-chain view.",
   "github": "https://github.com/pjamesjoyce/lcopt",
   "docs": "https://lcopt.readthedocs.io/",
   "layer": "Brightway extensions"
  },
  "carculator": {
   "label": "carculator",
   "category": "inventory",
   "categoryLabel": "INVENTORY",
   "tooltip": "Models present and future passenger-car life cycles.",
   "description": "Builds fully parameterized vehicle inventories across technologies, sizes, years, and scenarios and exports them for calculation in Brightway and other LCA software.",
   "github": "https://github.com/Laboratory-for-Energy-Systems-Analysis/carculator",
   "docs": "https://carculator.readthedocs.io/",
   "layer": "Sector & sustainability models"
  },
  "carculator_truck": {
   "label": "carculator_truck",
   "category": "inventory",
   "categoryLabel": "INVENTORY",
   "tooltip": "Models present and future freight-truck life cycles.",
   "description": "Generates parameterized truck inventories and impacts across powertrains, sizes, duty cycles, years, and scenario-specific background systems.",
   "github": "https://github.com/Laboratory-for-Energy-Systems-Analysis/carculator_truck",
   "docs": "https://carculator-truck.readthedocs.io/",
   "layer": "Sector & sustainability models"
  },
  "carculator_bus": {
   "label": "carculator_bus",
   "category": "inventory",
   "categoryLabel": "INVENTORY",
   "tooltip": "Models present and future urban-bus life cycles.",
   "description": "Generates technology- and year-specific urban-bus inventories, including vehicle production, energy supply, use, maintenance, and end of life.",
   "github": "https://github.com/Laboratory-for-Energy-Systems-Analysis/carculator_bus",
   "docs": "https://carculator-bus.readthedocs.io/",
   "layer": "Sector & sustainability models"
  },
  "carculator_two_wheeler": {
   "label": "carculator_two_wheeler",
   "category": "inventory",
   "categoryLabel": "INVENTORY",
   "tooltip": "Models present and future two-wheeler life cycles.",
   "description": "Creates parameterized inventories for bicycles, scooters, and motorcycles across powertrains, sizes, use patterns, years, and background scenarios.",
   "github": "https://github.com/Laboratory-for-Energy-Systems-Analysis/carculator_two_wheeler",
   "docs": "https://carculator-two-wheeler.readthedocs.io/",
   "layer": "Sector & sustainability models"
  },
  "sense": {
   "label": "SENSE",
   "category": "inventory",
   "categoryLabel": "INVENTORY",
   "tooltip": "Adds social LCA data and methods to Brightway inventories.",
   "description": "Maps PSILCA social indicators and methods into ecoinvent, Regioinvent, or foreground databases so environmental and social impacts can be assessed together.",
   "github": "https://github.com/nicoschr/SENSE",
   "docs": null,
   "layer": "Sector & sustainability models"
  },
  "pelca": {
   "label": "PELCA",
   "category": "assessment",
   "categoryLabel": "ASSESSMENT",
   "tooltip": "Assesses modular power-electronics life cycles over time.",
   "description": "Uses Brightway to model diagnosability, repair, replacement, maintenance, and lifetime scenarios for modular power-electronics systems.",
   "github": "https://github.com/merce-fra/PELCA",
   "docs": null,
   "layer": "Sector & sustainability models"
  },
  "prismlca": {
   "label": "PrismLCA",
   "category": "ui",
   "categoryLabel": "USER INTERFACE",
   "tooltip": "Open-source desktop LCA app on Brightway 2.5, with an AI agent that helps build, analyse and report models.",
   "description": "PrismLCA is a free, open-source (AGPL-3.0) desktop application for life cycle assessment, built on the Brightway 2.5 engine. Models are built as process networks on a visual canvas, with parameters, formulas and scenarios, and results can be explored through contribution trees and scenario comparisons. An AI agent works on the same model as the user to research missing data, build the model, explain results and draft a study report, with every step logged and undoable. Workspaces are standard Brightway projects, so they can also be opened in Python. It is currently in beta.",
   "github": "https://github.com/prismlca/prismlca",
   "docs": "https://www.prismlca.com/handbook/"
  }
 },
 "links": [
  {
   "a": "ecoinvent_interface",
   "b": "bw2io",
   "type": "data-flow",
   "text": "Downloaded ecoinvent releases can be imported through bw2io."
  },
  {
   "a": "bw_simapro_csv",
   "b": "bw2io",
   "type": "data-flow",
   "text": "Parsed SimaPro data can be exported in a bw2io-compatible structure."
  },
  {
   "a": "bw_interface_schemas",
   "b": "bw2io",
   "type": "integrates",
   "text": "Shared schemas define stable data contracts around Brightway import and export workflows."
  },
  {
   "a": "pyilcd",
   "b": "bw2io",
   "type": "integrates",
   "text": "ILCD objects can participate in Brightway import and exchange workflows."
  },
  {
   "a": "pyecospold",
   "b": "bw2io",
   "type": "data-flow",
   "text": "Typed Ecospold objects can feed inventory import and export workflows."
  },
  {
   "a": "brightpath",
   "b": "bw2io",
   "type": "integrates",
   "text": "BrightPath uses Brightway import structures when converting SimaPro data."
  },
  {
   "a": "bw_hestia_bridge",
   "b": "bw2data",
   "type": "data-flow",
   "text": "Converted Hestia cycles can be written as Brightway inventory databases."
  },
  {
   "a": "brightway_ef4lca",
   "b": "bw2data",
   "type": "data-flow",
   "text": "Processed ÖKOBAUDAT modules and proxy flows are written to Brightway databases."
  },
  {
   "a": "bw2io",
   "b": "bw2data",
   "type": "data-flow",
   "text": "Linked inventories and methods are written to Brightway projects."
  },
  {
   "a": "bw2data",
   "b": "bw_processing",
   "type": "data-flow",
   "text": "Project data are prepared as calculation-ready datapackages."
  },
  {
   "a": "bw_processing",
   "b": "matrix_utils",
   "type": "data-flow",
   "text": "Datapackage resources are mapped and assembled into matrices."
  },
  {
   "a": "stats_arrays",
   "b": "matrix_utils",
   "type": "integrates",
   "text": "Shared uncertainty definitions drive stochastic matrix samples."
  },
  {
   "a": "bw2calc",
   "b": "bw_processing",
   "type": "depends-on",
   "text": "Calculations consume matrix data supplied in bw_processing datapackages."
  },
  {
   "a": "bw2calc",
   "b": "matrix_utils",
   "type": "depends-on",
   "text": "Matrix construction and array iteration are delegated to matrix_utils."
  },
  {
   "a": "bw_graph_tools",
   "b": "bw2calc",
   "type": "depends-on",
   "text": "Graph traversal uses Brightway calculation objects and matrices."
  },
  {
   "a": "bw2analyzer",
   "b": "bw2calc",
   "type": "depends-on",
   "text": "Analysis helpers interpret results produced by bw2calc."
  },
  {
   "a": "bw2ui",
   "b": "bw2data",
   "type": "integrates",
   "text": "The interface exposes Brightway project and database operations."
  },
  {
   "a": "randonneur",
   "b": "bw2io",
   "type": "integrates",
   "text": "bw2io can apply Randonneur transformations during import workflows."
  },
  {
   "a": "ecoinvent_migrate",
   "b": "randonneur",
   "type": "data-flow",
   "text": "Migration generators produce Randonneur-compatible mapping resources."
  },
  {
   "a": "multifunctional",
   "b": "bw2data",
   "type": "extends",
   "text": "Multifunctional databases register Brightway-aware allocation behavior."
  },
  {
   "a": "bw2parameters",
   "b": "bw2data",
   "type": "extends",
   "text": "Parameter groups and formulas support parameterized Brightway inventory data."
  },
  {
   "a": "bw_aggregation",
   "b": "bw2calc",
   "type": "extends",
   "text": "Aggregated background processes reduce repeated calculation cost."
  },
  {
   "a": "edge_of_the_world",
   "b": "bw2calc",
   "type": "extends",
   "text": "The experimental backend explores richer exchanges behind matrix values."
  },
  {
   "a": "bw2regional",
   "b": "bw2calc",
   "type": "extends",
   "text": "Regionalized matrices add spatial differentiation to LCA calculations."
  },
  {
   "a": "bw_temporalis",
   "b": "bw2calc",
   "type": "extends",
   "text": "Temporal graph traversal builds on the Brightway calculation stack."
  },
  {
   "a": "dynamic_characterization",
   "b": "bw_temporalis",
   "type": "integrates",
   "text": "Temporalis inventories can be characterized with time-dependent functions."
  },
  {
   "a": "dynamic_characterization",
   "b": "bw_timex",
   "type": "integrates",
   "text": "Timex inventories can be characterized with time-dependent functions."
  },
  {
   "a": "lca_algebraic",
   "b": "bw2calc",
   "type": "extends",
   "text": "Symbolic foreground models compile to fast Brightway calculations."
  },
  {
   "a": "presamples",
   "b": "bw2calc",
   "type": "extends",
   "text": "Pre-sampled values can replace selected entries during calculations."
  },
  {
   "a": "activity_browser",
   "b": "bw2data",
   "type": "depends-on",
   "text": "Activity Browser reads and edits Brightway projects and inventories."
  },
  {
   "a": "activity_browser",
   "b": "bw2calc",
   "type": "depends-on",
   "text": "Activity Browser runs and interprets Brightway calculations."
  },
  {
   "a": "brightwebapp",
   "b": "bw2calc",
   "type": "integrates",
   "text": "Web applications can execute Brightway calculations through Pyodide."
  },
  {
   "a": "wurst",
   "b": "bw2data",
   "type": "integrates",
   "text": "Wurst transforms and relinks Brightway-compatible inventory datasets."
  },
  {
   "a": "premise",
   "b": "wurst",
   "type": "depends-on",
   "text": "Premise uses Wurst operations to transform and relink inventories."
  },
  {
   "a": "mescal",
   "b": "bw2calc",
   "type": "depends-on",
   "text": "mescal uses Brightway calculations to derive life-cycle impact indicators for energy system models."
  },
  {
   "a": "mescal",
   "b": "wurst",
   "type": "depends-on",
   "text": "mescal uses Wurst to transform and relink life-cycle inventory datasets."
  },
  {
   "a": "premise",
   "b": "mescal",
   "type": "data-flow",
   "text": "mescal can use premise's additional inventories for energy-system technologies not covered by ecoinvent."
  },
  {
   "a": "premise",
   "b": "shrecc",
   "type": "data-flow",
   "text": "SHRECC can map prospective electricity systems onto premise and IAM-specific background databases."
  },
  {
   "a": "shrecc",
   "b": "bw2data",
   "type": "data-flow",
   "text": "SHRECC writes period-specific electricity-consumption inventories to Brightway databases."
  },
  {
   "a": "shrecc",
   "b": "bw2calc",
   "type": "integrates",
   "text": "SHRECC can calculate hourly impacts from retained electricity mixes with Brightway LCIA methods."
  },
  {
   "a": "regioinvent",
   "b": "bw2data",
   "type": "data-flow",
   "text": "Regioinvent writes nationalized supply chains, spatialized flows, and methods to Brightway projects."
  },
  {
   "a": "regiopremise",
   "b": "regioinvent",
   "type": "extends",
   "text": "Regiopremise adapts Regioinvent's regionalization workflow to premise databases and IAM regions."
  },
  {
   "a": "regiopremise",
   "b": "premise",
   "type": "integrates",
   "text": "Regiopremise consumes prospective inventories generated by premise."
  },
  {
   "a": "premise",
   "b": "trails",
   "type": "data-flow",
   "text": "Premise exports time-indexed datapackages consumed by TRAILS."
  },
  {
   "a": "premise",
   "b": "pulpo",
   "type": "data-flow",
   "text": "Prospective premise databases can provide scenario backgrounds for life-cycle optimization."
  },
  {
   "a": "pulpo",
   "b": "bw2calc",
   "type": "depends-on",
   "text": "PULPO derives optimization systems from Brightway life-cycle inventory matrices."
  },
  {
   "a": "premise",
   "b": "prosperdyn",
   "type": "data-flow",
   "text": "ProspeRdyn imports premise backgrounds for successive time steps."
  },
  {
   "a": "prosperdyn",
   "b": "bw2calc",
   "type": "depends-on",
   "text": "ProspeRdyn calculates its time-specific inventories through Brightway."
  },
  {
   "a": "premise",
   "b": "enbios",
   "type": "data-flow",
   "text": "ENBIOS can use premise to define prospective inventories for energy-system scenarios."
  },
  {
   "a": "enbios",
   "b": "bw2calc",
   "type": "depends-on",
   "text": "ENBIOS delegates life-cycle calculations to Brightway."
  },
  {
   "a": "pathways",
   "b": "bw2calc",
   "type": "integrates",
   "text": "Pathways uses LCA calculations to score technology deployment over time."
  },
  {
   "a": "trails",
   "b": "edges",
   "type": "integrates",
   "text": "TRAILS can characterize temporal inventories with EDGES methods."
  },
  {
   "a": "polyviz",
   "b": "bw2calc",
   "type": "depends-on",
   "text": "Polyviz turns Brightway calculation outputs into interactive visualizations."
  },
  {
   "a": "flodym",
   "b": "odym",
   "type": "extends",
   "text": "flodym reworks ODYM concepts into a modern dimension-aware API."
  },
  {
   "a": "futura",
   "b": "wurst",
   "type": "depends-on",
   "text": "Futura used Wurst transformations to build future databases."
  },
  {
   "a": "ocelot",
   "b": "bw2io",
   "type": "data-flow",
   "text": "Ocelot system models produced inventory files suitable for LCA import."
  },
  {
   "a": "openlca2bw",
   "b": "bw2data",
   "type": "data-flow",
   "text": "Converted openLCA flows, processes, and methods are written into Brightway projects."
  },
  {
   "a": "brightway_olca",
   "b": "bw2data",
   "type": "data-flow",
   "text": "Inventory data read from openLCA through IPC can enter Brightway projects."
  },
  {
   "a": "aligned_converter",
   "b": "bw2data",
   "type": "data-flow",
   "text": "ALIGNED inventory tables can be converted directly into Brightway databases and dictionaries."
  },
  {
   "a": "fauldier",
   "b": "bw2data",
   "type": "data-flow",
   "text": "Normalized spreadsheet inventories are emitted in a Brightway-compatible form."
  },
  {
   "a": "pylcaio",
   "b": "bw2data",
   "type": "data-flow",
   "text": "Hybridized process and input-output systems are created for use in Brightway projects."
  },
  {
   "a": "simodin",
   "b": "bw2data",
   "type": "data-flow",
   "text": "Simulation-derived life-cycle datasets can be exported as Brightway databases."
  },
  {
   "a": "pandarus",
   "b": "bw2regional",
   "type": "integrates",
   "text": "Pandarus prepares spatial intersections used in regionalized Brightway calculations."
  },
  {
   "a": "moca",
   "b": "bw2calc",
   "type": "extends",
   "text": "MOCA adds parallel, structured Monte Carlo workflows around Brightway calculations."
  },
  {
   "a": "optimex",
   "b": "bw_timex",
   "type": "integrates",
   "text": "Optimex can reuse time-explicit product systems prepared with bw_timex."
  },
  {
   "a": "optimex",
   "b": "bw2calc",
   "type": "depends-on",
   "text": "Optimex derives life-cycle coefficients and constraints from the Brightway calculation system."
  },
  {
   "a": "premise",
   "b": "optimex",
   "type": "data-flow",
   "text": "Prospective premise backgrounds can supply the evolving systems optimized by Optimex."
  },
  {
   "a": "pbaesa",
   "b": "bw2data",
   "type": "data-flow",
   "text": "Planetary-boundary characterization methods are registered in Brightway projects."
  },
  {
   "a": "pbaesa",
   "b": "bw2calc",
   "type": "integrates",
   "text": "Absolute sustainability indicators are evaluated with Brightway life-cycle calculations."
  },
  {
   "a": "iwp_reborn",
   "b": "bw2data",
   "type": "data-flow",
   "text": "Generated IMPACT World+ resources can be installed as Brightway LCIA methods."
  },
  {
   "a": "premise_gwp",
   "b": "bw2data",
   "type": "data-flow",
   "text": "IPCC climate methods and additional characterization factors are registered in Brightway."
  },
  {
   "a": "premise_gwp",
   "b": "premise",
   "type": "integrates",
   "text": "The methods cover additional flows used in prospective premise inventories."
  },
  {
   "a": "lcpy",
   "b": "bw2calc",
   "type": "depends-on",
   "text": "LcPy derives unit impacts from Brightway databases for dynamic parametric models."
  },
  {
   "a": "relics",
   "b": "bw2data",
   "type": "data-flow",
   "text": "Metal resource-extraction indicators are added to Brightway method registries."
  },
  {
   "a": "bw_matchbox",
   "b": "bw2data",
   "type": "depends-on",
   "text": "The matching interface reads and reconciles activities across Brightway databases."
  },
  {
   "a": "firefly",
   "b": "bw2data",
   "type": "depends-on",
   "text": "Firefly browses and edits Brightway projects, activities, exchanges, and databases."
  },
  {
   "a": "firefly",
   "b": "bw2calc",
   "type": "depends-on",
   "text": "Firefly runs Brightway LCIA and contribution calculations through its backend."
  },
  {
   "a": "lcopt",
   "b": "bw2data",
   "type": "depends-on",
   "text": "lcopt stored and parameterized foreground inventory models in Brightway projects."
  },
  {
   "a": "lcopt",
   "b": "bw2calc",
   "type": "depends-on",
   "text": "lcopt used Brightway calculations for scenarios, results, and contribution analysis."
  },
  {
   "a": "carculator",
   "b": "bw2io",
   "type": "data-flow",
   "text": "Parameterized passenger-car inventories can be exported for import into Brightway."
  },
  {
   "a": "carculator_truck",
   "b": "bw2io",
   "type": "data-flow",
   "text": "Parameterized truck inventories can be exported for import into Brightway."
  },
  {
   "a": "carculator_bus",
   "b": "bw2io",
   "type": "data-flow",
   "text": "Parameterized bus inventories can be exported for import into Brightway."
  },
  {
   "a": "carculator_two_wheeler",
   "b": "bw2io",
   "type": "data-flow",
   "text": "Parameterized two-wheeler inventories can be exported for import into Brightway."
  },
  {
   "a": "premise",
   "b": "carculator",
   "type": "data-flow",
   "text": "Premise scenarios can provide time- and pathway-specific background inventories for passenger cars."
  },
  {
   "a": "premise",
   "b": "carculator_truck",
   "type": "data-flow",
   "text": "Premise scenarios can provide time- and pathway-specific background inventories for trucks."
  },
  {
   "a": "premise",
   "b": "carculator_bus",
   "type": "data-flow",
   "text": "Premise scenarios can provide time- and pathway-specific background inventories for buses."
  },
  {
   "a": "premise",
   "b": "carculator_two_wheeler",
   "type": "data-flow",
   "text": "Premise scenarios can provide time- and pathway-specific background inventories for two-wheelers."
  },
  {
   "a": "sense",
   "b": "bw2data",
   "type": "extends",
   "text": "SENSE augments Brightway inventories with social flows, indicators, and LCIA methods."
  },
  {
   "a": "regioinvent",
   "b": "sense",
   "type": "data-flow",
   "text": "SENSE can enrich Regioinvent databases with mapped social indicators."
  },
  {
   "a": "pelca",
   "b": "bw2calc",
   "type": "depends-on",
   "text": "PELCA uses Brightway to calculate impacts across power-electronics life-cycle scenarios."
  }
 ],
 "toolcats": {
  "dynamic_characterization": [
   {
    "cat": "temporal",
    "main": true
   }
  ],
  "presamples": [
   {
    "cat": "classical",
    "main": true
   },
   {
    "cat": "scenario",
    "main": false
   }
  ],
  "pandarus": [
   {
    "cat": "regionalized",
    "main": true
   }
  ],
  "moca": [
   {
    "cat": "classical",
    "main": true
   }
  ],
  "bw_graph_tools": [
   {
    "cat": "classical",
    "main": true
   }
  ],
  "trails": [
   {
    "cat": "temporal",
    "main": true
   },
   {
    "cat": "scenario",
    "main": false
   }
  ],
  "pulpo": [
   {
    "cat": "prospective",
    "main": true
   },
   {
    "cat": "scenario",
    "main": false
   }
  ],
  "prosperdyn": [
   {
    "cat": "temporal",
    "main": true
   },
   {
    "cat": "prospective",
    "main": true
   }
  ],
  "optimex": [
   {
    "cat": "temporal",
    "main": true
   },
   {
    "cat": "prospective",
    "main": true
   }
  ],
  "pbaesa": [
   {
    "cat": "classical",
    "main": true
   }
  ],
  "iwp_reborn": [
   {
    "cat": "regionalized",
    "main": true
   },
   {
    "cat": "classical",
    "main": false
   }
  ],
  "premise_gwp": [
   {
    "cat": "prospective",
    "main": true
   },
   {
    "cat": "temporal",
    "main": false
   }
  ],
  "lcpy": [
   {
    "cat": "parameterized",
    "main": true
   },
   {
    "cat": "temporal",
    "main": false
   }
  ],
  "relics": [
   {
    "cat": "classical",
    "main": true
   }
  ],
  "enbios": [
   {
    "cat": "scenario",
    "main": true
   },
   {
    "cat": "prospective",
    "main": false
   }
  ],
  "pelca": [
   {
    "cat": "temporal",
    "main": true
   },
   {
    "cat": "parameterized",
    "main": false
   }
  ],
  "bw2parameters": [
   {
    "cat": "parameterized",
    "main": true
   }
  ],
  "mescal": [
   {
    "cat": "scenario",
    "main": true
   },
   {
    "cat": "prospective",
    "main": false
   }
  ],
  "regioinvent": [
   {
    "cat": "regionalized",
    "main": true
   }
  ],
  "regiopremise": [
   {
    "cat": "regionalized",
    "main": true
   },
   {
    "cat": "prospective",
    "main": true
   }
  ],
  "shrecc": [
   {
    "cat": "temporal",
    "main": true
   },
   {
    "cat": "prospective",
    "main": false
   }
  ],
  "flodym": [
   {
    "cat": "temporal",
    "main": true
   },
   {
    "cat": "scenario",
    "main": false
   }
  ],
  "odym": [
   {
    "cat": "temporal",
    "main": true
   }
  ],
  "carculator": [
   {
    "cat": "parameterized",
    "main": true
   },
   {
    "cat": "prospective",
    "main": true
   }
  ],
  "carculator_truck": [
   {
    "cat": "parameterized",
    "main": true
   },
   {
    "cat": "prospective",
    "main": true
   }
  ],
  "carculator_bus": [
   {
    "cat": "parameterized",
    "main": true
   },
   {
    "cat": "prospective",
    "main": true
   }
  ],
  "carculator_two_wheeler": [
   {
    "cat": "parameterized",
    "main": true
   },
   {
    "cat": "prospective",
    "main": true
   }
  ],
  "lcopt": [
   {
    "cat": "parameterized",
    "main": true
   }
  ],
  "simodin": [
   {
    "cat": "parameterized",
    "main": true
   }
  ],
  "prismlca": [
   {
    "cat": "classical",
    "main": true
   },
   {
    "cat": "parameterized",
    "main": false
   },
   {
    "cat": "scenario",
    "main": false
   }
  ]
 },
 "height": 920
};
