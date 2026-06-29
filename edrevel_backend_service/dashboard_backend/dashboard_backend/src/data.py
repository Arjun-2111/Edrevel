import json
import pandas as pd

with open ("src/json_data/command_center_synthetic_dataset.json") as f:
    overall_data = json.load(f)
    workers_df = pd.DataFrame(overall_data["workers.json"]["workers"])
    skill_gaps_summary_df = pd.DataFrame(overall_data["skill_gaps_summary.json"]["plant_skill_gaps"])
    role_profiles_df = pd.DataFrame(overall_data["role_profiles.json"]["roles"])
    skill_taxonomy_df = pd.DataFrame(overall_data["skill_taxonomy.json"]["skills"])
    assessments_df = pd.DataFrame(overall_data["assessments.json"]["assessments"])
    certifications_df = pd.DataFrame(overall_data["certifications.json"]["certifications"])
    learning_history_df = pd.DataFrame(overall_data["learning_history.json"]["learning_history"])
    program_catalog_df = pd.DataFrame(overall_data["program_catalog.json"]["program_catalog"])



def get_readiness_snapshot():
    return overall_data["readiness_snapshot.json"]


